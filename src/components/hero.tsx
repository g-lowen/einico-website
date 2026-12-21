import { Box, Container, Typography } from "@mui/material";

interface HeroProps {
  title: string;
  subtitle: string;
}

export const Hero = ({ title, subtitle }: HeroProps) => {
  return (
    <Box
      sx={{
        paddingTop: { xs: 4, md: 8 },
        overflowWrap: "break-word",
        textAlign: "center",
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h3" fontWeight="bold" sx={{ mb: 1.5 }}>
          {title}
        </Typography>
        <Typography variant="h5">{subtitle}</Typography>
      </Container>
    </Box>
  );
};
