import { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CircularProgress,
} from '@mui/material';
import {
  People,
  Museum,
  Visibility,
  Category,
} from '@mui/icons-material';
import api from '../utils/axios';

function Dashboard() {
  const [stats, setStats] = useState({
    totalVisitors: 0,
    totalExhibitions: 0,
    totalArtifacts: 0,
    activeUsers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Uncomment when API is ready
      // const response = await api.dashboard.getStats();
      // setStats(response.data);

      // Mock data for now
      setTimeout(() => {
        setStats({
          totalVisitors: 12543,
          totalExhibitions: 45,
          totalArtifacts: 2341,
          activeUsers: 8,
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Visitors',
      value: stats.totalVisitors,
      icon: <Visibility sx={{ fontSize: 40 }} />,
      color: '#5D4037',
    },
    {
      title: 'Exhibitions',
      value: stats.totalExhibitions,
      icon: <Museum sx={{ fontSize: 40 }} />,
      color: '#8B6F47',
    },
    {
      title: 'Artifacts',
      value: stats.totalArtifacts,
      icon: <Category sx={{ fontSize: 40 }} />,
      color: '#A1887F',
    },
    {
      title: 'Active Users',
      value: stats.activeUsers,
      icon: <People sx={{ fontSize: 40 }} />,
      color: '#6D4C41',
    },
  ];

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {statCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                height: '100%',
                position: 'relative',
                overflow: 'visible',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  }}
                >
                  <Box>
                    <Typography color="text.secondary" gutterBottom variant="body2">
                      {card.title}
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ fontWeight: 600 }}>
                      {card.value.toLocaleString()}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      backgroundColor: card.color,
                      color: 'white',
                      borderRadius: 2,
                      p: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, height: '400px' }}>
            <Typography variant="h6" gutterBottom>
              Visitor Statistics
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '90%',
              }}
            >
              <Typography color="text.secondary">
                Chart visualization will be added here
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '400px' }}>
            <Typography variant="h6" gutterBottom>
              Recent Activities
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary" paragraph>
                No recent activities
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;
