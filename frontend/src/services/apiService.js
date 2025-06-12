const apiUrl = import.meta.env.VITE_API_URL;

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

        if(!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Login failed')
        }

        const data = await response.json();
        localStorage.setItem('token', data.token);

    } catch (error) {
        console.error('Login error message: ', error.message);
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

export const getTracks = async(token) => {
    try {
        const response = await fetch(`${apiUrl}/tracks`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            method: 'GET' //GET is optional since it's the default method
        });

        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to fetch tracks');
    }
}