import { Box, Typography, Link, Grid } from "@mui/material";

interface FooterLinkColumnProps {
  title: string;
  links: Array<{ label: string; href: string }>;
}

export const FooterLinkColumn = ({ title, links }: FooterLinkColumnProps) => {
  return (
    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
      <Typography variant="h6" gutterBottom fontWeight="bold">
        {title}
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            color="grey.400"
            underline="hover"
          >
            {link.label}
          </Link>
        ))}
      </Box>
    </Grid>
  );
};
