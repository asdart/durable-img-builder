# Biz Image Builder

AI-powered business image generator. Select a business type, customize the style and mood, and generate professional marketing images using **GPT Image 1** — OpenAI's latest and most capable image generation model.

## Features

- **18 Business Types** — Lawn Care, Plumbing, Wellness, Personal Trainer, Restaurant, Bakery, Real Estate, Auto Repair, Photography, Cleaning, Hair Salon, Dental, Pet Care, Yoga, Accounting, Florist, Construction, Tutoring
- **6 Image Styles** — Photorealistic, Illustration, Minimalist, Vintage, Corporate, Vibrant & Bold
- **6 Mood Options** — Professional, Friendly & Warm, Luxurious, Energetic, Calm & Serene, Trustworthy
- **3 Image Sizes** — Square (1024x1024), Landscape (1536x1024), Portrait (1024x1536)
- **3 Quality Levels** — Low (fastest), Medium (balanced), High (best quality)
- **Custom Details** — Add your own specific instructions to fine-tune the generation
- **People-First** — All images prominently feature real people actively working
- **Download** — Save generated images directly to your device
- **Prompt Transparency** — View the prompt used to generate each image

## Getting Started

### Prerequisites

- Node.js 18+
- An OpenAI API key

### Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure your API key:**

   Open `.env.local` and replace the placeholder with your OpenAI API key:

   ```
   OPENAI_API_KEY=your-openai-api-key-here
   ```

   Get your API key at: https://platform.openai.com/api-keys
   - Sign up for an OpenAI account
   - Go to API Keys
   - Create a new secret key and copy it

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Open** [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Next.js 16** with App Router
- **TypeScript**
- **Tailwind CSS v4**
- **GPT Image 1** via OpenAI API (latest image generation model)

## Why GPT Image 1?

**GPT Image 1** is OpenAI's most advanced image generation model, offering:
- Superior instruction following and prompt adherence
- Photorealistic people and faces
- Excellent text rendering in images
- Natural lighting, shadows, and textures
- Professional business photography quality
- Transparent background support

## Usage

1. Pick a business type from the grid (use the search bar to filter)
2. Select an image style (Photorealistic, Illustration, etc.)
3. Choose a mood (Professional, Friendly, Luxurious, etc.)
4. Optionally pick a size, quality level, and add custom details
5. Click **Generate Image** and wait ~10-30 seconds
6. Download the image or view the prompt used

## Cost

Each image generation uses GPT Image 1 via OpenAI. Pricing is pay-as-you-go:
- See [OpenAI pricing](https://openai.com/api/pricing/) for current rates
- Quality level affects cost (low < medium < high)
- Larger sizes cost more than smaller ones
