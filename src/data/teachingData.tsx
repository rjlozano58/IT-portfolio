export interface TeachingPhoto {
  src: string;      // path inside /public, e.g. "/teaching/sandbox_class.jpg"
  alt: string;      // describes the photo for screen readers
  caption: string;  // short line shown under the photo
  tag?: string;     // small label, e.g. "Sandbox" or "Everyone Can Code"
}

export const teachingData = {
  title: "Teaching & Community",
  intro:
    "Teaching is where I learned to explain technology so anyone can understand it. I lead the Swift 101 program at Sandbox and spend my summers teaching high school students with Everyone Can Code.",
  highlights: [
    "Swift 101 Program Lead",
    "100% Swift Associate pass rate",
    "Onboard & train new instructors",
    "Curriculum used across Chicago",
  ],
  photos: [
    // Add your Sandbox teaching photos to /public/teaching/ and list them here.
    // Example:
    // {
    //   src: "/teaching/sandbox_swift101.jpg",
    //   alt: "Rogelio teaching a Swift 101 class at Sandbox",
    //   caption: "Leading a Swift 101 session at Sandbox",
    //   tag: "Sandbox",
    // },
    {
      src: "/storybloom_and_me.jpeg",
      alt: "Rogelio with two students from the StoryBloom team at an Everyone Can Code event",
      caption: "With the StoryBloom team I coached",
      tag: "Everyone Can Code",
    },
    {
      src: "/storybloom_at_apple.jpeg",
      alt: "The StoryBloom app presented on a large screen at an Apple event",
      caption: "StoryBloom presenting at an Apple event",
      tag: "Everyone Can Code",
    },
    {
      src: "/ecc_2026_showcase.jpeg",
      alt: "Students in the audience at the Everyone Can Code 2026 showcase",
      caption: "Everyone Can Code 2026 showcase",
      tag: "Everyone Can Code",
    },
  ] as TeachingPhoto[],
};