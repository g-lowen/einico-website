import { Box, Container, Divider, Grid, Typography } from "@mui/material";
import { FooterLinkColumn } from "./footer-link-column";
import { FooterInfoColumn } from "./footer-info-column";

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "grey.900",
        color: "white",
        paddingBlock: 6,
      }}
    >
      <Container
        maxWidth="lg"
        sx={{ display: "flex", flexDirection: "column", gap: 4 }}
      >
        <Grid container spacing={4} justifyContent="space-around">
          <FooterInfoColumn
            title="Einico AB"
            content="Expert consulting services to drive growth and innovation."
          />

          <FooterLinkColumn
            title="Contact"
            links={[
              { label: "info@einico.com", href: "mailto:info@einico.com" },
              { label: "+46 123 456 789", href: "tel:+46123456789" },
            ]}
          />
        </Grid>
        <Divider />
        <Box
          sx={{
            textAlign: "center",
          }}
        >
          <Typography variant="body2" color="grey.400">
            &copy; {new Date().getFullYear()} Einico AB. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
