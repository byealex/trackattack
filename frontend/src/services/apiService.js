const apiUrl = import.meta.env.VITE_API_URL;

export const getHomeFeed = async() => {
    try {
        const response = await fetch(`${apiUrl}/`);

        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to profile');
    }
}

export const register = async (username, email, password) => {
    try {
        const response = await fetch(`${apiUrl}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username,
                email,
                password
            })
        });

        if(!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Registration failed')
        }

        // return await response.json();
    } catch (error) {
        console.error('Register error message: ', error.message);
    }
}

export const login = async (username, password) => {
    try {
        const response = await fetch(`${apiUrl}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();
        localStorage.setItem('token', data.token);

    } catch (error) {
        console.error('Login error message: ', error.message);
        throw new Error(error.error || 'Login failed')
    }
}

export const getProfile = async(token) => {
    try {
        const response = await fetch(`${apiUrl}/users/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            method: 'GET' //GET is optional since it's the default method
        });

        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to profile');
    }
}

export const getUser = async(token, id) => {
    try {
        const response = await fetch(`${apiUrl}/users/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            method: 'GET' //GET is optional since it's the default method
        });

        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to profile');
    }
}

export const editProfile = async(token, userId, formData) => {
    try {
        const response = await fetch(`${apiUrl}/users/${userId}/edit`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to update profile');
    }
}

export const deleteProfile = async(token, userId) => {
    try {
        const response = await fetch(`${apiUrl}/users/${userId}`, {
            method: 'DELETE',
            headers: {
                // 'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
        });

        return await response.json();
    } catch (error) {
        console.log('Delete profile error message: ', error.message);
        throw new Error('Failed to delete profile');
    }
}

export const getTracks = async() => {
    try {
        const response = await fetch(`${apiUrl}/tracks`);
        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to fetch tracks');
    }
}

export const getTrack = async(token, id) => {
    try {
        const response = await fetch(`${apiUrl}/tracks/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to fetch tracks');
    }
}

export const getGames = async() => {
    try {
        const response = await fetch(`${apiUrl}/games`);

        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to fetch tracks');
    }
}

export const postLap = async (token, lapData) => {
    try {
        const response = await fetch(`http://localhost:3000/laps/newLap`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(lapData)
        });

        return await response.json();

    } catch (error) {
        console.error('Post lap error message: ', error.message);
        throw new Error(error.error || 'Lap post failed')
    }
}

export const updateLap = async (token, lapData) => {
    try {
        const response = await fetch(`http://localhost:3000/laps/${lapData.id}/edit`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(lapData)
        });

        return await response.json();

    } catch (error) {
        console.error('Update lap error message: ', error.message);
        throw new Error(error.error || 'Lap update failed')
    }
}

export const deleteLap = async (token, lapData) => {
    try {
        const response = await fetch(`http://localhost:3000/laps/${lapData.id}/delete`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
        });

        return await response.json();

    } catch (error) {
        console.error('Delete lap error message: ', error.message);
        throw new Error(error.error || 'Lap delete failed')
    }
}

export const getLapDetails = async(token, id) => {
    try {
        const response = await fetch(`${apiUrl}/laps/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            method: 'GET'
        });
        return await response.json();
    } catch (error) {
        console.log(error.message)
        throw new Error('Failed to fetch lap detail')
    }
}

export const getComments = async(token, id) => {
    try {
        const response = await fetch(`http://localhost:3000/laps/${id}/comments`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            method: 'GET'
        });
        return await response.json();
    } catch (error) {
        console.log(error.message)
        throw new Error('Failed to fetch comments')
    }
}

export const postComment = async (token, lapId, commentInput) => {
    try {
        const response = await fetch(`http://localhost:3000/laps/${lapId}/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                lap_id: lapId,
                content: commentInput
            })
        });

        return await response.json();

    } catch (error) {
        console.error('Post comment error message: ', error.message);
        throw new Error(error.error || 'Comment post failed')
    }
}

export const updateComment = async (token, lapId, commentInput) => {
    try {
        const response = await fetch(`http://localhost:3000/comments/${lapId}/edit`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                content: commentInput
            })
        });

        return await response.json();

    } catch (error) {
        console.error('Update comment error message: ', error.message);
        throw new Error(error.error || 'Comment update failed')
    }
}

export const deleteComment = async (token, id) => {
    try {
        const response = await fetch(`http://localhost:3000/comments/${id}/delete`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        return await response.json();

    } catch (error) {
        console.error('Delete comment error message: ', error.message);
        throw new Error(error.error || 'Comment delete failed')
    }
}