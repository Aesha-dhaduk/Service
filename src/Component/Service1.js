import React, { useState, useEffect } from 'react';
import {
  // Layout Components from @mui/material
  Container,
  Grid,
  Box,
  Card,
  CardContent,
  CardMedia,
  Modal,
  
  // Typography from @mui/material
  Typography,
  
  // Form Components from @mui/material
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  
  // UI Components from @mui/material
  Button,
  Chip,
  Stack,
  Rating,
  Divider,
  IconButton,
  Alert,
  Snackbar,
  CircularProgress,
  Skeleton,
  
  // Icons from @mui/icons-material (FIXED!)
  InputAdornment
} from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Import icons from @mui/icons-material (CORRECT LOCATION)
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CategoryIcon from '@mui/icons-material/Category';
import CloseIcon from '@mui/icons-material/Close';
import BusinessIcon from '@mui/icons-material/Business';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';

// Import JSON data
import servicesData from '../Data/Service.json';

// Create theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
    },
    secondary: {
      main: '#764ba2',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
  },
});

// Service Card Component
const ServiceCard = ({ service, onClick, onCall, onEmail }) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6
        }
      }}
      onClick={onClick}
    >
      <CardMedia
        component="img"
        height="140"
        image={service.imageUrl}
        alt={service.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        <Stack spacing={1.5}>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start">
            <Typography variant="h6" component="h2" noWrap>
              {service.name}
            </Typography>
            <Box display="flex" alignItems="center">
              <Rating value={service.rating} precision={0.1} size="small" readOnly />
              <Typography variant="body2" color="text.secondary" ml={0.5}>
                {service.rating}
              </Typography>
            </Box>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {service.tagline}
          </Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip
              icon={<CategoryIcon />}
              label={service.category}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.75rem' }}
            />
            <Chip
              icon={<LocationOnIcon />}
              label={service.city}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.75rem' }}
            />
          </Stack>

          <Typography variant="caption" color="text.secondary">
            {service.yearsInBusiness} years in business
          </Typography>

          <Stack direction="row" spacing={1} mt={1}>
            <Button
              fullWidth
              variant="contained"
              size="small"
              startIcon={<PhoneIcon />}
              onClick={(e) => {
                e.stopPropagation();
                onCall();
              }}
            >
              Call
            </Button>
            <Button
              fullWidth
              variant="outlined"
              size="small"
              startIcon={<EmailIcon />}
              onClick={(e) => {
                e.stopPropagation();
                onEmail();
              }}
            >
              Email
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

// Service Modal Component
const ServiceModal = ({ service, open, onClose, onCall, onEmail }) => {
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: '95%', sm: '80%', md: '600px' },
    maxHeight: '90vh',
    bgcolor: 'background.paper',
    borderRadius: 2,
    boxShadow: 24,
    p: 4,
    overflowY: 'auto'
  };

  if (!service) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={3}>
          <Box>
            <Typography variant="h4" component="h2" gutterBottom>
              {service.name}
            </Typography>
            <Typography variant="subtitle1" color="primary" gutterBottom>
              {service.tagline}
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        <Box
          component="img"
          src={service.imageUrl}
          alt={service.name}
          sx={{
            width: '100%',
            height: 250,
            objectFit: 'cover',
            borderRadius: 1,
            mb: 3
          }}
        />

        <Stack spacing={3}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box display="flex" alignItems="center">
              <Rating value={service.rating} precision={0.1} readOnly />
              <Typography variant="body1" ml={1}>
                {service.rating} / 5.0
              </Typography>
            </Box>
            <Chip
              icon={<BusinessIcon />}
              label={`${service.yearsInBusiness} years in business`}
              variant="outlined"
            />
          </Box>

          <Box>
            <Typography variant="h6" gutterBottom>
              About
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {service.description}
            </Typography>
          </Box>

          <Divider />

          <Stack direction="row" spacing={2}>
            <Box display="flex" alignItems="center">
              <CategoryIcon color="action" sx={{ mr: 1 }} />
              <Typography variant="body1">
                <strong>Category:</strong> {service.category}
              </Typography>
            </Box>
            <Box display="flex" alignItems="center">
              <LocationOnIcon color="action" sx={{ mr: 1 }} />
              <Typography variant="body1">
                <strong>Location:</strong> {service.city}
              </Typography>
            </Box>
          </Stack>

          <Divider />

          <Box>
            <Typography variant="h6" gutterBottom>
              Contact Information
            </Typography>
            <Stack spacing={2} mt={2}>
              <Box display="flex" alignItems="center">
                <PhoneIcon color="primary" sx={{ mr: 2 }} />
                <Typography variant="body1">
                  {service.phone}
                </Typography>
              </Box>
              <Box display="flex" alignItems="center">
                <EmailIcon color="primary" sx={{ mr: 2 }} />
                <Typography variant="body1">
                  {service.email}
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Stack direction="row" spacing={2} mt={2}>
            <Button
              variant="contained"
              size="large"
              startIcon={<PhoneIcon />}
              onClick={onCall}
              sx={{ flex: 1 }}
            >
              Call Now
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<EmailIcon />}
              onClick={onEmail}
              sx={{ flex: 1 }}
            >
              Send Email
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Modal>
  );
};

// Search Filters Component
const SearchFilters = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedCity,
  setSelectedCity,
  sortBy,
  setSortBy,
  categories,
  cities
}) => {
  return (
    <Box sx={{ mb: 4 }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            placeholder="Search services by name or tagline..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            size="small"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel>
              <Box display="flex" alignItems="center">
                <FilterListIcon fontSize="small" sx={{ mr: 1 }} />
                Category
              </Box>
            </InputLabel>
            <Select
              value={selectedCategory}
              label="Category"
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel>City</InputLabel>
            <Select
              value={selectedCity}
              label="City"
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              {cities.map((city) => (
                <MenuItem key={city} value={city}>
                  {city}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <FormControl fullWidth size="small">
            <InputLabel>
              <Box display="flex" alignItems="center">
                <SortIcon fontSize="small" sx={{ mr: 1 }} />
                Sort By
              </Box>
            </InputLabel>
            <Select
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="name">Name</MenuItem>
              <MenuItem value="rating">Rating</MenuItem>
              <MenuItem value="city">City</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );
};

// Loading Skeleton Component
const LoadingSkeleton = () => {
  return (
    <Container maxWidth="lg">
      <Box textAlign="center" mb={4}>
        <Skeleton variant="text" width="60%" height={60} sx={{ mx: 'auto', mb: 2 }} />
        <Skeleton variant="text" width="40%" height={30} sx={{ mx: 'auto' }} />
      </Box>

      <Grid container spacing={2} mb={4}>
        {[1, 2, 3, 4].map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item}>
            <Skeleton variant="rectangular" height={56} sx={{ borderRadius: 1 }} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={item}>
            <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

// Main Service Directory Component
const ServiceDirectory = () => {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [notification, setNotification] = useState({ open: false, message: '', type: 'success' });

  // Extract unique categories and cities for filters
  const categories = ['All', ...new Set(servicesData.services.map(service => service.category))];
  const cities = ['All', ...new Set(servicesData.services.map(service => service.city))];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setServices(servicesData.services);
      setFilteredServices(servicesData.services);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = [...services];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(service =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.tagline.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(service => service.category === selectedCategory);
    }

    // Apply city filter
    if (selectedCity !== 'All') {
      filtered = filtered.filter(service => service.city === selectedCity);
    }

    // Apply sorting
    switch (sortBy) {
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'city':
        filtered.sort((a, b) => a.city.localeCompare(b.city));
        break;
      default:
        break;
    }

    setFilteredServices(filtered);
  }, [searchTerm, selectedCategory, selectedCity, sortBy, services]);

  const handleServiceClick = (service) => {
    setSelectedService(service);
  };

  const handleCloseModal = () => {
    setSelectedService(null);
  };

  const handleCall = (phone) => {
    setNotification({
      open: true,
      message: `Calling ${phone}...`,
      type: 'info'
    });
  };

  const handleEmail = (email) => {
    setNotification({
      open: true,
      message: `Email sent to ${email}`,
      type: 'success'
    });
  };

  const handleCloseNotification = () => {
    setNotification({ ...notification, open: false });
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <LoadingSkeleton />
      </Container>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 2
      }}>
        <Container maxWidth="lg" sx={{ 
          background: 'white',
          borderRadius: 3,
          boxShadow: 24,
          py: 4,
          px: { xs: 2, sm: 4 },
          minHeight: 'calc(100vh - 32px)'
        }}>
          {/* Header */}
          <Box textAlign="center" mb={4}>
            <Typography variant="h3" component="h1" gutterBottom sx={{ 
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Service Directory
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Find the best services in your area
            </Typography>
          </Box>

          {/* Search and Filters */}
          <SearchFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
            sortBy={sortBy}
            setSortBy={setSortBy}
            categories={categories}
            cities={cities}
          />

          {/* Results Count */}
          <Typography variant="body1" color="text.secondary" mb={3}>
            Showing {filteredServices.length} of {services.length} services
          </Typography>

          {/* Services Grid */}
          {filteredServices.length === 0 ? (
            <Box textAlign="center" py={8}>
              <Typography variant="h5" color="text.secondary" gutterBottom>
                No services found
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Try adjusting your search or filters
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {filteredServices.map((service) => (
                <Grid item key={service.id} xs={12} sm={6} md={4} lg={3}>
                  <ServiceCard
                    service={service}
                    onClick={() => handleServiceClick(service)}
                    onCall={() => handleCall(service.phone)}
                    onEmail={() => handleEmail(service.email)}
                  />
                </Grid>
              ))}
            </Grid>
          )}

          {/* Service Detail Modal */}
          {selectedService && (
            <ServiceModal
              service={selectedService}
              open={!!selectedService}
              onClose={handleCloseModal}
              onCall={() => handleCall(selectedService.phone)}
              onEmail={() => handleEmail(selectedService.email)}
            />
          )}

          {/* Notification Snackbar */}
          <Snackbar
            open={notification.open}
            autoHideDuration={3000}
            onClose={handleCloseNotification}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          >
            <Alert onClose={handleCloseNotification} severity={notification.type} sx={{ width: '100%' }}>
              {notification.message}
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

// Export the main component
export default ServiceDirectory;