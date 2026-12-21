import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Link,
} from "@mui/material";
import { Hero } from "./hero";
import { useText } from "../i18n";
import { PageMeta } from "./page-meta";

export const Contact = () => {
  const { contact: text, company, meta } = useText();

  return (
    <>
      <PageMeta title={meta.contact.title} description={meta.contact.description} />
      <Hero title={text.hero.title} subtitle={text.hero.subtitle} />

      <Container maxWidth="lg" sx={{ paddingBlock: { xs: 4, md: 8 } }}>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" component="h2" gutterBottom fontWeight="bold">
              {text.info.title}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {text.info.text}
            </Typography>

            <Box
              sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 3 }}
            >
              <Box>
                <Typography variant="h6" component="h3" gutterBottom fontWeight="bold">
                  {text.info.email}
                </Typography>
                <Link href={`mailto:${company.email}`} underline="hover">
                  {company.email}
                </Link>
              </Box>

              <Box>
                <Typography variant="h6" component="h3" gutterBottom fontWeight="bold">
                  {text.info.phone}
                </Typography>
                <Link href={company.phoneHref} underline="hover">
                  {company.phone}
                </Link>
              </Box>

              <Box>
                <Typography variant="h6" component="h3" gutterBottom fontWeight="bold">
                  {text.info.address}
                </Typography>
                <Typography variant="body1" color="text.secondary" component="address" fontStyle="normal">
                  {company.address.map((line) => (
                    <Box component="span" key={line} sx={{ display: "block" }}>
                      {line}
                    </Box>
                  ))}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" component="h2" gutterBottom fontWeight="bold">
              {text.form.title}
            </Typography>
            {/* TODO (Phase 5): connect the form to a form service. */}
            <Box
              component="form"
              sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 3 }}
            >
              <TextField label={text.form.name} variant="outlined" fullWidth required />
              <TextField
                label={text.form.email}
                variant="outlined"
                type="email"
                fullWidth
                required
              />
              <TextField
                label={text.form.subject}
                variant="outlined"
                fullWidth
                required
              />
              <TextField
                label={text.form.message}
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
                {text.form.submit}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};
