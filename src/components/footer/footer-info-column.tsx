import { Typography, Grid } from "@mui/material";
import { BrandName } from "../brand-name";

interface FooterInfoColumnProps {
  title: string;
  content: string | string[];
}

export const FooterInfoColumn = ({ title, content }: FooterInfoColumnProps) => {
  const lines = Array.isArray(content) ? content : [content];

  return (
    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
      <Typography variant="h6" component="h2" gutterBottom fontWeight="bold">
        <BrandName text={title} />
      </Typography>
      {lines.map((line, index) => (
        <Typography key={index} variant="body2" color="grey.400">
          {line}
        </Typography>
      ))}
    </Grid>
  );
};
