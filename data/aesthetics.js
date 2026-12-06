const moodPresets = {
  happy: [
    {
      aesthetic: "Sunlit Retro",
      colors: ["#FFD166", "#FF9F1C", "#FFF3B0", "#06D6A0"],
      fonts: {
        heading: "'Fredoka', sans-serif",
        body: "'Nunito', sans-serif"
      },
      description: "Warm, radiant, and full of optimism. Bright yellows and playful curves bring instant joy.",
      imageKeywords: ["sunshine", "summer picnic", "yellow flowers"]
    },
    {
      aesthetic: "Pastel Pop",
      colors: ["#FFADAD", "#FFD6A5", "#FDFFB6", "#CAFFBF"],
      fonts: {
        heading: "'Poppins', sans-serif",
        body: "'Open Sans', sans-serif"
      },
      description: "Lighthearted and bubbly with soft candy tones and uplifting energy.",
      imageKeywords: ["pastel sky", "ice cream", "colorful balloons"]
    },
    {
      aesthetic: "Golden Hour Glow",
      colors: ["#FFB703", "#FB8500", "#FFDDD2", "#8ECAE6"],
      fonts: {
        heading: "'Pacifico', cursive",
        body: "'Quicksand', sans-serif"
      },
      description: "Warm sunset tones and carefree vibes that capture the feeling of a perfect afternoon.",
      imageKeywords: ["golden hour", "beach sunset", "laughing friends"]
    }
  ],

  sad: [
    {
      aesthetic: "Rainy Day Melancholy",
      colors: ["#2B2D42", "#8D99AE", "#EDF2F4", "#4A5759"],
      fonts: {
        heading: "'Playfair Display', serif",
        body: "'Lora', serif"
      },
      description: "Quiet, reflective, and cool-toned, capturing the stillness of overcast skies.",
      imageKeywords: ["rainy window", "cloudy sky", "empty street"]
    },
    {
      aesthetic: "Midnight Blue",
      colors: ["#0D1B2A", "#1B263B", "#415A77", "#778DA9"],
      fonts: {
        heading: "'Merriweather', serif",
        body: "'Source Sans Pro', sans-serif"
      },
      description: "Deep shadows and muted blues for introspection and late-night thoughts.",
      imageKeywords: ["night fog", "blue hour", "moonlight water"]
    },
    {
      aesthetic: "Faded Polaroid",
      colors: ["#5C5470", "#B9B4C7", "#FAF0E6", "#352F44"],
      fonts: {
        heading: "'Libre Baskerville', serif",
        body: "'PT Serif', serif"
      },
      description: "Nostalgic, muted lavender-grays and soft textures made for quiet reflection.",
      imageKeywords: ["vintage camera", "wilted flowers", "misty forest"]
    }
  ],

  calm: [
    {
      aesthetic: "Sage & Linen Minimalist",
      colors: ["#CCD5AE", "#E9EDC9", "#FEFAE0", "#D4A373"],
      fonts: {
        heading: "'Cormorant Garamond', serif",
        body: "'Quicksand', sans-serif"
      },
      description: "Grounded, earthy, and peaceful. Soft greens and warm neutrals help clear the mind.",
      imageKeywords: ["matcha tea", "linen texture", "sunlit leaves"]
    },
    {
      aesthetic: "Coastal Breeze",
      colors: ["#E0FBFC", "#C2DFE3", "#9DB4C0", "#5C6B73"],
      fonts: {
        heading: "'Cinzel', serif",
        body: "'Montserrat', sans-serif"
      },
      description: "Airy ocean mist and smooth driftwood tones for slow, steady breathing.",
      imageKeywords: ["calm ocean waves", "smooth pebbles", "morning mist"]
    },
    {
      aesthetic: "Cozy Cottagecore",
      colors: ["#EDE0D4", "#E6CCB2", "#DDB892", "#7F5539"],
      fonts: {
        heading: "'Fraunces', serif",
        body: "'Karla', sans-serif"
      },
      description: "Warm cream, baked clay, and soft wood tones that feel like a quiet morning indoors.",
      imageKeywords: ["warm coffee mug", "open book", "soft knit blanket"]
    }
  ],

  energetic: [
    {
      aesthetic: "Cyber Neon Pulse",
      colors: ["#FF007F", "#00F5D4", "#FEE440", "#1A1A2E"],
      fonts: {
        heading: "'Orbitron', sans-serif",
        body: "'Roboto', sans-serif"
      },
      description: "High-voltage contrast and electric hues built for momentum and action.",
      imageKeywords: ["neon city lights", "laser grid", "night traffic blur"]
    },
    {
      aesthetic: "Bold Streetwear",
      colors: ["#E63946", "#F1FAEE", "#1D3557", "#FFB703"],
      fonts: {
        heading: "'Anton', sans-serif",
        body: "'Inter', sans-serif"
      },
      description: "Punchy primary colors and strong typography that demand attention.",
      imageKeywords: ["skateboard park", "graffiti wall", "sneakers urban"]
    },
    {
      aesthetic: "Solar Surge",
      colors: ["#FF5400", "#FFBD00", "#390099", "#FF0054"],
      fonts: {
        heading: "'Bebas Neue', sans-serif",
        body: "'Work Sans', sans-serif"
      },
      description: "Fiery oranges, electric violet, and unstoppable forward drive.",
      imageKeywords: ["running track", "concert stage lights", "abstract flames"]
    }
  ]
};
export { moodPresets };
