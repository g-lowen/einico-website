import { Link as RouterLink } from "react-router-dom";
import { Box, Link, Typography } from "@mui/material";
import { useText } from "../i18n";
import { PageMeta } from "./page-meta";

export default function NotFound() {
  const { notFound: text, meta } = useText();

  return (
    <Box
      sx={{ textAlign: "center", paddingBlock: { xs: 8, md: 16 }, paddingInline: 2 }}
    >
      <PageMeta title={meta.notFound.title} description={meta.notFound.description} noindex />
      <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
        {text.title}
      </Typography>
      <Typography variant="body1" gutterBottom>
        {text.text}
      </Typography>
      <Link component={RouterLink} to="/" underline="hover">
        {text.link}
      </Link>
    </Box>
  );
}
