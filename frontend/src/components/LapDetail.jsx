import {useEffect, useState} from "react";
import * as apiService from '../services/apiService.js';
import {Link, useNavigate, useParams} from "react-router-dom";
import io from "socket.io-client";
import ReactPlayer from 'react-player';
import { formatDistanceToNow } from 'date-fns';

import '../styles/LapDetail.css';

// Get API URL from .env file
// const apiUrl = import.meta.env.VITE_API_URL;
const backendUrl = import.meta.env.VITE_API_URL.replace('/api', '');

// Connect to backend WebSocket server
const socket = io(backendUrl);

function LapDetail() {
    const { id } = useParams();
    const [lap, setLap] = useState({});
    const [user, setUser] = useState('');
    const [lapOwner, setLapOwner] = useState({});
    const [track, setTrack] = useState({});

    // Toggle for showing full lap info (basic vs. detailed)
    const [showAllInfos, setShowAllInfos] = useState(false);

    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    // comments
    const [comments, setComments] = useState([]);
    const [commentInput, setCommentInput] = useState('');
    const [editInput, setEditInput] = useState('');
    const [editingCommentId, setEditingCommentId] = useState(null);

    const fetchLapDetails = async () => {
        try {
            const token = localStorage.getItem('token');
            const lapDetails = await apiService.getLapDetails(token, id);
            setLap(lapDetails);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) navigate('/');
        } finally {
            setIsLoading(false);
        }
    };

    // fetch currently logged-in user (for comments, edit checks, etc.)
    const fetchUser = async () => {
        setIsLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getProfile(token);
            setUser(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) navigate('/');
        } finally {
            setIsLoading(false);
        }
    };

    // fetch lap owner's profile data (username, avatar, etc.)
    const fetchLapOwner = async () => {
        setIsLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getUser(token, lap.user_id);
            setLapOwner(data);
        } catch (error) {
            console.error('Failed to fetch lap owner:', error.message);
            if(error.status === 401 || error.status === 403) navigate('/');
        } finally {
            setIsLoading(false);
        }
    };

    const fetchTrack = async () => {
        setIsLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getTrack(token, lap.track_id);
            setTrack(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) navigate('/tracks');
        } finally {
            setIsLoading(false);
        }
    };

    const fetchComments = async () => {
        setIsLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getComments(token, id);
            setComments(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) navigate('/');
        } finally {
            setIsLoading(false);
        }
    };

    // submit a new comment
    const handleSendComment = async () => {
        setError('');
        try {
            if (!commentInput.trim()) return;
            const token = localStorage.getItem('token');
            await apiService.postComment(token, id, commentInput);
            setCommentInput('');
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) navigate('/');
        }
    };

    // update an existing comment
    const handleUpdateComment = async (id) => {
        setError('');
        try {
            if (!editInput.trim()) return;
            const token = localStorage.getItem('token');
            await apiService.updateComment(token, id, editInput);
            setEditInput('');
            setEditingCommentId(null);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) navigate('/');
        }
    };

    // delete a comment (with confirmation prompt)
    const handleDeleteComment = async (id) => {
        if (!confirm('Delete this comment?')) return;

        setError('');

        try {
            const token = localStorage.getItem('token');
            await apiService.deleteComment(token, id);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) navigate('/');
        }
    };

    // Initial load: lap details, logged-in user, and comments
    useEffect(() => {
        fetchLapDetails();
        fetchUser();
        fetchComments();
    }, [id]); // Dependency: re-run this effect if the route param `id` changes

    // Fetch lap owner's profile after lap is loaded
    // Once `lap.user_id` becomes available (after lap details are fetched),
    useEffect(() => {
        if (lap.user_id) fetchLapOwner();
    }, [lap.user_id]);

    // Fetch track details after lap is loaded
    useEffect(() => {
        if (lap.track_id) fetchTrack();
    }, [lap.track_id]);

    useEffect(() => {
        // When someone posts a new comment
        socket.on('newComment', (comment) => {
            if (comment.lap_id === lap.id) {
                setComments(prev => [comment, ...prev]);
            }
        });

        // When a comment is edited
        socket.on('updateComment', (updatedComment) => {
            setComments(prev =>
                prev.map(c =>
                    c.id === updatedComment.id ? { ...c, ...updatedComment } : c
                )
            );
        });

        // When a comment is deleted
        socket.on('deleteComment', (commentId) => {
            setComments(prev => prev.filter(c => c.id !== commentId));
        });

        // Clean up on unmount
        return () => {
            socket.off('newComment');
            socket.off('updateComment');
            socket.off('deleteComment');
        };
    }, [lap.id]);

    const visibleLaps = lapOwner.laps?.slice(0, 5);

    const visibleInfo = !showAllInfos ? (
        <div className="lap-stats">
            <div className="lap-stats-main-info">
                <p className='highlight'>{lap.lap_time}</p>
                <p>{lap.track_name}</p>
                <p>{lap.type}</p>
                <p>{lap.game_name}</p>
            </div>
            {lap.verified ? (
                <div className="verified" aria-label="Verified lap">
                    Verified
                    <img src="/verified.svg" alt="" aria-hidden="true" />
                </div>
            ) : (
                <p className="unverified">Not verified</p>
            )}
        </div>
    ) : (
        <div>
            <div className="lap-stats">
                <div className="lap-stats-main-info">
                    <p className='highlight'>{lap.lap_time}</p>
                    <p>{lap.track_name}</p>
                    <p>{lap.type}</p>
                    <p>{lap.game_name}</p>
                </div>
                {lap.verified ? (
                    <div className="verified">
                        Verified
                        <img src="/verified.svg" alt="" aria-hidden="true" />
                    </div>
                ) : (
                    <p className="unverified">Not verified</p>
                )}
            </div>
            <div className="lap-stats-additional-row">
                <p>{track.location}</p>
                <p>{lap.car}</p>
            </div>
            <p>{lap.setup_type} setup</p>
            <p>{lap.setup_notes}</p>
        </div>
    );

    if (isLoading) return <div>Loading lap details...</div>;
    if (error) return <div style={{ color: 'red' }}>{error}</div>;

    return (
        <div className='content'>
            {/* Back button to return to the previous page */}
            <button id='return-btn' onClick={() => navigate(-1)} aria-label="Go back">
                <img id="return-arrow" src="/back_arrow.svg" alt="" aria-hidden="true"/>
            </button>
            <h1>Lap Details</h1>

            <div className="lap-detail-container">
                <div className="lap-main">
                    {/* Header: submission time and "Edit" button for owner */}
                    <div className="lap-main-header">
                        {lap.created_at && formatDistanceToNow(lap.created_at, { addSuffix: true })}
                        {lap.user_id === user.id && <Link className="edit" to={`/laps/${lap.id}/edit`}>Edit</Link>}
                    </div>

                    {/* Main media preview: video if available, fallback to image */}
                    {lap.media_url ? (
                        <div className="media-wrapper">
                            <ReactPlayer
                                className="react-player"
                                url={lap.media_url}
                                width="100%"
                                height="100%"
                                controls
                                playing={false}
                            />
                        </div>
                    ) : (
                        <div>
                            <img
                                className="fallback-track-layout-img"
                                src={`${backendUrl}${lap.track_layout}`}
                                alt={`Layout of the track ${lap.track_name}`}
                            />
                        </div>
                    )}

                    {/* Lap stats — either short or full view */}
                    {visibleInfo}

                    {/* Toggle button to show/hide full lap info */}
                    <div className='show-more-container'>
                        <button className='show-more' onClick={() => setShowAllInfos(prev => !prev)}>
                            {showAllInfos ? 'Show less' : 'Show more'}
                            <img
                                src={`/${showAllInfos ? 'show_more_arrow_up' : 'show_more_arrow_down'}.svg`}
                                alt=""
                                aria-hidden="true"
                            />
                        </button>
                    </div>

                    {/* Comment Section */}
                    <div className="comment-section">
                        <h2>Comments</h2>

                        {/* Comment input box and post button */}
                        <div className="typing-section">
                            <span id="user">{user.username}</span>
                            <input
                                type="text"
                                placeholder="Write something..."
                                value={commentInput}
                                onChange={(e) => setCommentInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
                            />
                            <button id="send-btn" onClick={handleSendComment}>Post</button>
                        </div>

                        {/* Display all comments */}
                        <div className="all-comments">
                            {/*if no comments available, display this message*/}
                            {comments.length === 0 ? (
                                <div className='empty-comments-state'>
                                    <p>Be the first one to comment!</p>
                                </div>
                            ) : (
                                comments.map(comment => (
                                    <div className='single-comment' key={comment.id}>
                                        <p className="comment-header"><strong>@{comment.username}</strong> <span className="created-at">{formatDistanceToNow(comment.created_at, { addSuffix: true })}</span></p>

                                        {/* If editing this comment, show editable input */}
                                        {editingCommentId === comment.id ? (
                                            <div>
                                                <input
                                                    value={editInput}
                                                    onChange={(e) => setEditInput(e.target.value)}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') handleUpdateComment(comment.id);
                                                        if (e.key === 'Escape') setEditingCommentId(null);
                                                    }}
                                                />
                                                <button onClick={() => handleUpdateComment(comment.id)}>Save</button>
                                                <button onClick={() => setEditingCommentId(null)}>Cancel</button>
                                            </div>
                                        ) : (
                                            <div className="comment-text">
                                                <p>{comment.content}</p>
                                                {comment.user_id === user.id && (
                                                    <div className="options">
                                                        <button id="edit-comment" onClick={() => {
                                                            setEditingCommentId(comment.id);
                                                            setEditInput(comment.content);
                                                        }}>Edit</button>
                                                        <button className="delete-btn" onClick={() => handleDeleteComment(comment.id)}>Delete</button>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar with user info and related laps */}
                <div className="lap-sidebar">

                    {/* Lap owner's user card */}
                    <div className="user-card">
                        <img
                            className="profile-pic"
                            src={lapOwner.profile_image_url ? `${backendUrl}${lapOwner.profile_image_url}` : '/default-avatar.png'}
                            alt="User avatar"
                        />
                        <p className="highlight"><strong>{lapOwner.username}</strong></p>
                    </div>

                    {/* More laps from this user */}
                    <div className="lap-list">
                        <h3>More From This User</h3>
                        <div>
                            {visibleLaps?.slice(0, 3).map((lap) => (
                                <div
                                    className="more-from-user"
                                    key={lap.id}
                                    tabIndex={0}
                                    onClick={() => navigate(`/laps/${lap.id}`)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') navigate(`/laps/${lap.id}`);
                                    }}
                                >
                                    <div>
                                        <p><strong>{lap.track_name}</strong></p>
                                        <div className="more-from-user-times">
                                            <p>{lap.lap_time}</p>
                                            {lap.verified !== 0 && (
                                                <div>
                                                    <img src="/verified.svg" alt="Verified lap badge" />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className='more-from-user-additional-infos'>
                                        <p>{lap.game_name}</p>
                                        <p>{lap.type}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Leaderboard for this track */}
                    <div className="lap-list">
                        <h3>This Track's Leaderboard</h3>
                        {track.leaderboard?.map((lap) => (
                            <div
                                className="leaderboard-row"
                                key={lap.id}
                                tabIndex={0}
                                onClick={() => navigate(`/laps/${lap.id}`)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') navigate(`/laps/${lap.id}`);
                                }}
                            >
                                <div className="username">{lap.username}</div>
                                <div className="lap-time">
                                    {lap.verified === 1 && (
                                        <img src="/verified.svg" alt="Verified lap badge" />
                                    )}
                                    <span className="highlight">{lap.lap_time}</span>
                                </div>
                                <div className="game">{lap.game_name}</div>
                                <div className="lap-type">{lap.type}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LapDetail;
