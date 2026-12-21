import { Box, Typography, Link, Grid } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

interface FooterLinkColumnProps {
  title: string;
  /** Use `to` for pages on this site, `href` for mailto:, tel: or external links. */
  links: Array<{ label: string } & ({ to: string } | { href: string })>;
}

export const FooterLinkColumn = ({ title, links }: FooterLinkColumnProps) => {
  return (
    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
      <Typography variant="h6" component="h2" gutterBottom fontWeight="bold">
        {title}
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {links.map((link) =>
          "to" in link ? (
            <Link
              key={link.label}
              component={RouterLink}
              to={link.to}
              color="grey.400"
              underline="hover"
            >
              {link.label} →
            </Link>
          ) : (
            <Link
              key={link.label}
              href={link.href}
              color="grey.400"
              underline="hover"
            >
              {link.label}
            </Link>
          ),
        )}
      </Box>
    </Grid>
  );
};
