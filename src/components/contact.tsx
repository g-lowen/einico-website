import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
} from "@mui/material";
import { Hero } from "./hero";

export const Contact = () => {
  return (
    <main>
      <Hero
        title="Get in Touch"
        subtitle="We'd love to hear from you. Let's discuss how we can help your business grow."
      />

      <Container maxWidth="lg" sx={{ paddingBlock: 8 }}>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold">
              Contact Information
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Have a question or want to work together? Fill out the form or
              reach out directly.
            </Typography>

            <Box
              sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 3 }}
            >
              <Box>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Email
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  info@einico.com
                </Typography>
              </Box>

              <Box>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Phone
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  +46 123 456 789
                </Typography>
              </Box>

              <Box>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  Address
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Einico AB
                  <br />
                  Storgatan 123
                  <br />
                  111 22 Stockholm
                  <br />
                  Sweden
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold">
              Send us a Message
            </Typography>
            <Box
              component="form"
              sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 3 }}
            >
              <TextField label="Name" variant="outlined" fullWidth required />
              <TextField
                label="Email"
                variant="outlined"
                type="email"
                fullWidth
                required
              />
              <TextField
                label="Subject"
                variant="outlined"
                fullWidth
                required
              />
              <TextField
                label="Message"
                variant="outlined"
                multiline
                rows={6}
                fullWidth
                required
              />
              <Button
                variant="contained"
                size="large"
                sx={{ alignSelf: "flex-start" }}
              >
                Send Message
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </main>
  );
};
