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
      />
      <ContentSection
        title="Digital Transformation"
        description={[
          "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.",
          "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi.",
        ]}
        imagePosition="right"
      />
      <ContentSection />
      <ContentSection
        title="Process Optimization"
        description={[
          "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
          "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt.",
        ]}
        imagePosition="left"
      />
      <ContentSection
        title="Process Optimization"
        description={[
          "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
          "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt.",
        ]}
        imagePosition="right"
      />
    </main>
  );
};
