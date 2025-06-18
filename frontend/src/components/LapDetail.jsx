import {useEffect, useState} from "react";
import * as apiService from '../services/apiService.js';
import {Link, useNavigate, useParams} from "react-router-dom";
import io from "socket.io-client";
import ReactPlayer from 'react-player';
import { formatDistanceToNow } from 'date-fns';

import './LapDetail.css'

const apiUrl = import.meta.env.VITE_API_URL;

const socket = io("http://localhost:3000");

function LapDetail() {
    const { id } = useParams();
    const [lap, setLap] = useState({});
    const [user, setUser] = useState('')
    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate()

    // comments
    const [comments, setComments] = useState([])
    const [commentInput, setCommentInput] = useState('');
    const [editInput, setEditInput] = useState('');
    const [editingCommentId, setEditingCommentId] = useState(null);

    const fetchLapDetails = async () => {
        try {
            const token = localStorage.getItem('token');
            const lapDetails = await apiService.getLapDetails(token, id);
            console.log(lapDetails);
            setLap(lapDetails);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

    // fetches the profile of the logged-in user so they can comment
     const fetchUser = async () => {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getProfile(token);
            console.log('Fetched user by id:', data);
            setUser(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

     const fetchComments = async () => {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getComments(token, id)
            setComments(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

    const handleSendComment = async () => {
        setIsLoading(true);
        setError('');

        try {
            if (!commentInput.trim()) return;
            const token = localStorage.getItem('token');
            await apiService.postComment(token, id, commentInput);
            setCommentInput('');
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateComment = async (id) => {
        setIsLoading(true);
        setError('');

        try {
            if (!editInput.trim()) return;
            const token = localStorage.getItem('token');
            await apiService.updateComment(token, id, editInput);
            setEditInput('');
            setEditingCommentId(null);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteComment = async (id) => {
        const confirmed = confirm('Delete this comment?');
        if(!confirmed) return;

        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            await apiService.deleteComment(token, id);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            console.log('Inside finally')
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchLapDetails();
        fetchUser();
        fetchComments();
    }, []);

    useEffect(() => {
        // NEW comment
        socket.on('newComment', (comment) => {
            if (comment.lap_id === lap.id) {
                setComments(prev => [comment, ...prev]);
            }
        });

        // UPDATED comment
        socket.on('updateComment', (updatedComment) => {
            setComments(prev =>
                prev.map(c =>
                    c.id === updatedComment.id ? { ...c, ...updatedComment } : c
                )
            );
        });

        // DELETED comment
        socket.on('deleteComment', (commentId) => {
            setComments(prev => prev.filter(c => c.id !== commentId));
        });

        // Cleanup on unmount or lap change
        return () => {
            socket.off('newComment');
            socket.off('updateComment');
            socket.off('deleteComment');
        };
    }, [lap.id]);


    // comments debugging purposes
    useEffect(() => {
        console.log("COMMENTS:", comments);
    }, [comments]);

    if(isLoading) return <div>Loading lap details...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return (
        <div className='content'>
            <Link>
                <img id="return-arrow" src="/../../public/back_arrow.svg" alt=""/>
            </Link>
            <h1>Lap Details</h1>
            {lap.user_id === user.id && <Link to={'/laps/'+lap.id+'/edit'}>Edit</Link>}

            {lap.created_at && formatDistanceToNow(lap.created_at, { addSuffix: true })}

            {lap.media_url ? (
                <div id="media-section" className="media-wrapper">
                    <ReactPlayer
                        url={lap.media_url}
                        width="420px"
                        height="315px"
                        controls
                        playing={false}
                        onPlay={() => console.log("Video started!")}
                        onError={(e) => console.error("Error loading video", e)}
                    />
                </div>) : (
                    <div>
                        <img className="track-layout" src={`${apiUrl}${lap.track_layout}`} alt="layout of the track"/>
                    </div>
                )
            }

            <div className="lap-stats">
                <p className='highlight'>{lap.lap_time}</p>
                <p>{lap.track_name}</p>
                <p>{lap.type}</p>
                <p>{lap.game_name}</p>
                <p>{lap.media_url ? 'verified' : 'not verified'}</p>
            </div>
            <br/>
            <p>{lap.setup_type}</p>
            <p>{lap.car}</p>
            <h2>Driver of this lap</h2>
            <p>{lap.username}</p>
            <h2>Logged in user</h2>
            <p>{user.username}</p>
            <h2>URL</h2>
            <p>{lap.media_url}</p>

            <div id="comment-section">
                <h2>Comments</h2>
                <div>
                    {user.username}
                    <input
                        type="text"
                        placeholder="Write something..."
                        value={commentInput}
                        onChange={(e) => setCommentInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
                    />
                    <button onClick={handleSendComment}>Post</button>
                </div>
                <div>
                    {comments.map(c => (
                        <div key={c.id}>
                            <p><strong>{c.username}</strong> {formatDistanceToNow(c.created_at, { addSuffix: true })}</p>

                            {editingCommentId === c.id ? (
                                // show input + save/cancel
                                <>
                                    <input
                                        value={editInput}
                                        onChange={(e) => setEditInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') handleUpdateComment(c.id);
                                            if (e.key === 'Escape') setEditingCommentId(null);
                                        }}
                                    />
                                    <button onClick={() => handleUpdateComment(c.id)}>Save</button>
                                    <button onClick={() => setEditingCommentId(null)}>Cancel</button>
                                </>
                            ) : (
                                // show static content + edit/delete
                                <>
                                    <p>{c.content}</p>
                                    {c.user_id === user.id && (
                                        <>
                                            <button onClick={() => {
                                                setEditingCommentId(c.id);
                                                setEditInput(c.content);
                                            }}>Edit</button>
                                            <button onClick={() => handleDeleteComment(c.id)}>Delete</button>
                                        </>
                                    )}
                                </>
                            )}
                            <br/>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default LapDetail