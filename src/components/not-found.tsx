import { Link as RouterLink } from "react-router-dom";
import { Box, Link, Typography } from "@mui/material";
import { useText } from "../i18n";

export default function NotFound() {
  const text = useText().notFound;

  return (
    <Box
      sx={{ textAlign: "center", paddingBlock: { xs: 8, md: 16 }, paddingInline: 2 }}
    >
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
