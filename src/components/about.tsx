import { Box, Container, Typography, Grid } from "@mui/material";

export const About = () => {
  return (
    <main>
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "white",
          py: 8,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            fontWeight="bold"
          >
            About Us
          </Typography>
          <Typography variant="h5">
            Delivering excellence in consulting services since day one
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold">
              Who We Are
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ textAlign: "center", p: 3 }}>
              <Typography variant="h3" color="primary" fontWeight="bold">
                10+
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Years Experience
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ textAlign: "center", p: 3 }}>
              <Typography variant="h3" color="primary" fontWeight="bold">
                50+
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Projects Completed
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ textAlign: "center", p: 3 }}>
              <Typography variant="h3" color="primary" fontWeight="bold">
                100%
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Client Satisfaction
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Typography
              variant="h4"
              gutterBottom
              fontWeight="bold"
              sx={{ mt: 4 }}
            >
              Our Mission
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta sunt explicabo.
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
              aut fugit, sed quia consequuntur magni dolores eos qui ratione
              voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem
              ipsum quia dolor sit amet.
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </main>
  );
};
