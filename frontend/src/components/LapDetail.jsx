import {useEffect, useState} from "react";
import * as apiService from '../services/apiService.js';
import {useNavigate, useParams} from "react-router-dom";
import io from "socket.io-client";

const socket = io("http://localhost:3000");

function LapDetail() {
    const { id } = useParams();
    const [lap, setLap] = useState('');
    const [user, setUser] = useState('')
    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate()

    // comments
    const [comments, setComments] = useState([])
    const [commentInput, setCommentInput] = useState('');
    const [editInput, setEditInput] = useState('');
    const [editingCommentId, setEditingCommentId] = useState(null);

    async function fetchLapDetails() {
        try {
            const token = localStorage.getItem('token');
            const lapDetails = await apiService.getLapDetail(token, id);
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
    async function fetchUser() {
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

    async function fetchComments() {
        const token = localStorage.getItem('token');
        const data = await apiService.getComments(token, id)
        setComments(data);
    }

    const handleSendComment = async () => {
        if (!commentInput.trim()) return;

        console.log(commentInput);

        const token = localStorage.getItem('token');
        const newComment = await apiService.postComment(token, id, commentInput);
        setComments(prev => [...prev, newComment]);
        setCommentInput('');
    };

    const handleUpdateComment = async (id) => {
        if (!editInput.trim()) return;

        console.log(editInput);

        const token = localStorage.getItem('token');
        const editedComment = await apiService.updateComment(token, id, editInput);
        setComments(prev =>
            prev.map(comment =>
                comment.id === id ? { ...comment, ...editedComment } : comment
            )
        );

        setEditInput('');
        setEditingCommentId(null);
    };

    const handleDeleteComment = async (id) => {
        const token = localStorage.getItem('token');
        await apiService.deleteComment(token, id);
        setComments(prev => prev.filter(comment => comment.id !== id));
        setCommentInput('');
    };

    useEffect(() => {
        fetchLapDetails();
        fetchUser();
        fetchComments();
    }, []);

    useEffect(() => {
        socket.on('newComment', (comment) =>  {
            if(comment.lap_id === lap.id) {
                setComments(prev => [...prev, comment]);
            }
        });

        return () => {
            socket.off('newComment');
        };
    }, [lap.id]);

    // comments debugging purposes
    useEffect(() => {
        console.log("COMMENTS:", comments);
    }, [comments]);


    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return (
        <div>
            <h1>Lap Detail Page</h1>
            <h2>lap id</h2>
            <p>{lap.id}</p>
            <h2>lap time</h2>
            <p>{lap.lap_time}</p>
            <h2>track name</h2>
            <p>{lap.track_name}</p>
            <h2>lap type</h2>
            <p>{lap.type}</p>
            <h2>Driver of this lap</h2>
            <p>{lap.username}</p>
            <h2>Logged in user</h2>
            <p>{user.username}</p>
            <h2>Verified?</h2>
            <h2>{lap.verified}</h2>
            <p>{lap.verified ? 'verified' : 'not verified'}</p>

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
                            <p><strong>{c.username}</strong> {c.created_at}</p>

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