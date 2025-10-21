const fetchStreakData = async () => {
    try {
        setLoading(true);

        const token = localStorage.getItem('token');
        const response = await fetch('/api/streak', {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            const data = await response.json();
            setStreak(data.currentStreak || 0);
        } else {
            throw new Error('Failed to fetch streak data');
        }

    } catch (error) {
        console.error('Error fetching streak data:', error);
        setStreak(0);
    } finally {
        setLoading(false);
    }
};