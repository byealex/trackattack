const apiUrl = import.meta.env.VITE_API_URL;

export const getUser = async(id) => {
    try {
        const response = await fetch(`${apiUrl}/users/${id}`, {
            headers: {
                // 'Authorization': `Bearer ${token}`
            },
            method: 'GET' //GET is optional since it's the default method
        });

        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to fetch user');
    }
}

export const getTracks = async() => {
    try {
        const response = await fetch(`${apiUrl}/tracks`, {
            headers: {
                // 'Authorization': `Bearer ${token}`
            },
            method: 'GET' //GET is optional since it's the default method
        });

        return await response.json();
    } catch (error) {
        console.log('Fetch error message: ', error.message);
        throw new Error('Failed to fetch user');
    }
}