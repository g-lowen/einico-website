import { Box, Container, Divider, Grid, Typography } from "@mui/material";
import { FooterLinkColumn } from "./footer-link-column";
import { FooterInfoColumn } from "./footer-info-column";
import { useText } from "../../i18n";
import { BrandName } from "../brand-name";

export const Footer = () => {
  const { footer, company } = useText();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "grey.900",
        color: "white",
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
              { label: company.phone, href: company.phoneHref },
              { label: footer.contactLink, to: "/contact" },
            ]}
          />
        </Grid>
        <Divider sx={{ borderColor: "grey.800" }} />
        <Box
          sx={{
            textAlign: "center",
          }}
        >
          <Typography variant="body2" color="grey.400">
            &copy; {new Date().getFullYear()} <BrandName text={footer.copyright} />
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
