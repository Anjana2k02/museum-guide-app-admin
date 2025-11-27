import { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Divider,
  Switch,
  FormControlLabel,
  Alert,
  Snackbar,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import api from '../utils/axios';

function Settings() {
  const [settings, setSettings] = useState({
    museumName: 'National Museum',
    museumEmail: 'info@museum.com',
    museumPhone: '+1 234 567 8900',
    museumAddress: '123 Museum Street, City, State 12345',
    openingHours: '9:00 AM - 6:00 PM',
    closingDays: 'Monday',
    ticketPrice: '15.00',
    enableOnlineBooking: true,
    enableNotifications: true,
    maintenanceMode: false,
  });

  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      // Uncomment when API is ready
      // const response = await api.settings.getAll();
      // setSettings(response.data);
      console.log('Settings loaded');
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // await api.settings.update(settings);
      console.log('Settings saved:', settings);
      setShowSuccess(true);
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Settings & Configurations
      </Typography>

      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Museum Information
              </Typography>
              <Divider sx={{ mb: 3 }} />

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Museum Name"
                    name="museumName"
                    value={settings.museumName}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="museumEmail"
                    type="email"
                    value={settings.museumEmail}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Phone"
                    name="museumPhone"
                    value={settings.museumPhone}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Address"
                    name="museumAddress"
                    multiline
                    rows={2}
                    value={settings.museumAddress}
                    onChange={handleChange}
                  />
                </Grid>
              </Grid>
            </Paper>

            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Operating Hours
              </Typography>
              <Divider sx={{ mb: 3 }} />

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Opening Hours"
                    name="openingHours"
                    value={settings.openingHours}
                    onChange={handleChange}
                    helperText="e.g., 9:00 AM - 6:00 PM"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Closing Days"
                    name="closingDays"
                    value={settings.closingDays}
                    onChange={handleChange}
                    helperText="e.g., Monday, Tuesday"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Ticket Price ($)"
                    name="ticketPrice"
                    type="number"
                    value={settings.ticketPrice}
                    onChange={handleChange}
                  />
                </Grid>
              </Grid>
            </Paper>

            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                System Configuration
              </Typography>
              <Divider sx={{ mb: 3 }} />

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.enableOnlineBooking}
                        onChange={handleChange}
                        name="enableOnlineBooking"
                      />
                    }
                    label="Enable Online Booking"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.enableNotifications}
                        onChange={handleChange}
                        name="enableNotifications"
                      />
                    }
                    label="Enable Email Notifications"
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={settings.maintenanceMode}
                        onChange={handleChange}
                        name="maintenanceMode"
                        color="warning"
                      />
                    }
                    label="Maintenance Mode"
                  />
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, position: 'sticky', top: 20 }}>
              <Typography variant="h6" gutterBottom>
                Actions
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                startIcon={<Save />}
                disabled={loading}
                sx={{ mb: 2 }}
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>

              <Alert severity="info" sx={{ mt: 2 }}>
                Changes will take effect immediately after saving.
              </Alert>
            </Paper>
          </Grid>
        </Grid>
      </form>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" onClose={() => setShowSuccess(false)}>
          Settings saved successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Settings;
