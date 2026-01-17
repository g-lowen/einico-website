import { Hero } from "./hero";
import { ContentSection } from "./content-section";

export const Home = () => {
  return (
    <main>
      <Hero
        title="Transform Your Business"
        subtitle="Expert consulting services to drive growth and innovation"
      />

      <ContentSection
        title="Strategic Planning"
        description={[
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
        ]}
        imagePosition="left"
        image={{
          url: "https://picsum.photos/600/400?random=1",
          alt: "Strategic Planning",
        }}
      />
      <ContentSection
        title="Digital Transformation"
        description={[
          "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.",
          "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi.",
        ]}
        imagePosition="right"
        image={{
          url: "https://picsum.photos/600/400?random=2",
          alt: "Digital Transformation",
        }}
      />
      <ContentSection
        image={{
          url: "https://picsum.photos/1200/400?random=3",
          alt: "Full width image",
        }}
      />
      <ContentSection
        title="Process Optimization"
        description={[
          "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
          "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt.",
        ]}
        imagePosition="left"
        image={{
          url: "https://picsum.photos/600/400?random=4",
          alt: "Process Optimization",
        }}
      />
      <ContentSection
        title="Process Optimization"
        description={[
          "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
          "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt.",
        ]}
        imagePosition="right"
        image={{
          url: "https://picsum.photos/600/400?random=5",
          alt: "Process Optimization",
        }}
      />
    </main>
  );
};
