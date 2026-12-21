import { Box, Container, Typography } from "@mui/material";

interface ServiceListProps {
  title: string;
  groups: Array<{ title: string; items: string[] }>;
}

const ROW_BORDER = { borderTop: 1, borderColor: "text.primary" } as const;

/** Plus icon that turns into a minus when its <details> is open. */
const PlusIcon = () => (
  <Box
    aria-hidden="true"
    sx={{
      position: "relative",
      flexShrink: 0,
      width: 18,
      height: 18,
      "&::before, &::after": {
        content: '""',
        position: "absolute",
        bgcolor: "text.primary",
        transition: "transform 0.2s ease",
      },
      // Horizontal bar
      "&::before": { top: "50%", left: 0, width: "100%", height: "1.5px", mt: "-0.75px" },
      // Vertical bar, hidden when open
      "&::after": { left: "50%", top: 0, height: "100%", width: "1.5px", ml: "-0.75px" },
      "details[open] > summary &::after": { transform: "scaleY(0)" },
    }}
  />
);

const GroupTitle = ({ children }: { children: string }) => (
  <Typography variant="h6" component="h3" fontWeight="bold">
    {children}
  </Typography>
);

const Items = ({ items }: { items: string[] }) => (
  <Box
    component="ul"
    sx={{ m: 0, pl: 3, pb: 2.5, display: "flex", flexDirection: "column", gap: 0.75 }}
  >
    {items.map((item) => (
      <Typography key={item} component="li" variant="body1">
        {item}
      </Typography>
    ))}
  </Box>
);

export const ServiceList = ({ title, groups }: ServiceListProps) => (
  <Container maxWidth="sm" component="section">
    <Typography
      variant="h4"
      component="h2"
      align="center"
      fontWeight="bold"
      sx={{ textTransform: "uppercase", letterSpacing: "0.03em", mb: { xs: 3, md: 4 } }}
    >
      {title}
    </Typography>

    <Box sx={{ borderBottom: 1, borderColor: "text.primary" }}>
      {groups.map((group) => (
        <Box component="details" key={group.title} sx={ROW_BORDER}>
          <Box
            component="summary"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              paddingBlock: 2,
              cursor: "pointer",
              listStyle: "none",
              "&::-webkit-details-marker": { display: "none" },
              "&:focus-visible": {
                outline: "2px solid",
                outlineColor: "primary.main",
                outlineOffset: 4,
              },
            }}
          >
            <GroupTitle>{group.title}</GroupTitle>
            <PlusIcon />
          </Box>
          <Items items={group.items} />
        </Box>
      ))}
    </Box>
  </Container>
);
