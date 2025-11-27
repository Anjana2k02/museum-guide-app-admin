import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import { Museum, Build, Security, Speed } from '@mui/icons-material';

function About() {
  const features = [
    {
      icon: <Museum sx={{ fontSize: 40 }} />,
      title: 'Museum Management',
      description: 'Comprehensive tools to manage exhibitions, artifacts, and collections efficiently.',
    },
    {
      icon: <Security sx={{ fontSize: 40 }} />,
      title: 'Secure & Reliable',
      description: 'Built with security best practices to protect your valuable museum data.',
    },
    {
      icon: <Speed sx={{ fontSize: 40 }} />,
      title: 'Fast & Modern',
      description: 'Modern React-based interface with Material UI for the best user experience.',
    },
    {
      icon: <Build sx={{ fontSize: 40 }} />,
      title: 'Customizable',
      description: 'Flexible configuration options to adapt to your museum\'s specific needs.',
    },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        About Us
      </Typography>

      <Paper sx={{ p: 4, mb: 3 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Museum sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
          <Typography variant="h3" gutterBottom color="primary">
            Museum Admin Panel
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Version 1.0.0
          </Typography>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Overview
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            The Museum Admin Panel is a comprehensive web-based management system designed to
            streamline museum operations. Built with modern technologies including React and
            Material UI, it provides an intuitive interface for managing visitors, exhibitions,
            artifacts, and administrative tasks.
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Our platform empowers museum administrators with powerful tools to efficiently
            manage their collections, track visitor statistics, and maintain operational
            excellence.
          </Typography>
        </Box>

        <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
          Key Features
        </Typography>

        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box
                    sx={{
                      color: 'primary.main',
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>
          Technology Stack
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Frontend
              </Typography>
              <Typography variant="body2" color="text.secondary">
                React 18.x
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Material UI 5.x
              </Typography>
              <Typography variant="body2" color="text.secondary">
                React Router v6
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Build Tools
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Vite
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ES Modules
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Box>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                API Integration
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Axios
              </Typography>
              <Typography variant="body2" color="text.secondary">
                RESTful API
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            &copy; 2024 Museum Admin Panel. All rights reserved.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}

export default About;
