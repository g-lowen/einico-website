import { Box, Container, Divider, Grid, Typography } from "@mui/material";
import { FooterLinkColumn } from "./footer-link-column";
import { FooterInfoColumn } from "./footer-info-column";
import { useText } from "../../i18n";
import { BRAND_YELLOW, BrandName } from "../brand-name";

export const Footer = () => {
  const { footer, company } = useText();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "grey.900",
        // All footer text in the logo's yellow.
        color: BRAND_YELLOW,
        paddingBlock: 6,
        marginTop: "auto",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{ display: "flex", flexDirection: "column", gap: 4 }}
      >
        <Grid container spacing={4} justifyContent="space-around">
          <FooterInfoColumn title={company.name} content={footer.tagline} />

          <FooterLinkColumn
            title={footer.contactTitle}
            links={[
              { label: company.email, href: `mailto:${company.email}` },
            ]}
          />
        </Grid>
        <Divider sx={{ borderColor: "grey.800" }} />
        <Box
          sx={{
            textAlign: "center",
          }}
        >
          <Typography variant="body2">
            &copy; {new Date().getFullYear()} <BrandName text={footer.copyright} />
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
