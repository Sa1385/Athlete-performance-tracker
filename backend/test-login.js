const testLogin = async () => {
    try {
        const response = await fetch('http://localhost:5000/api/v1/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: 'john@example.com',
                password: 'password123'
            })
        });

        const data = await response.json();

        if (response.ok) {
            console.log('Login Successful!');
            console.log('Token:', data.token ? 'Received' : 'Missing');
            console.log('User:', data.name);
        } else {
            console.log('Login Failed:', data);
        }
    } catch (error) {
        console.error('Network Error:', error.message);
    }
};

testLogin();
