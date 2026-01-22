-- Enable Row Level Security on all tables
ALTER TABLE public.linkedin_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reels_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insta_post_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.general_ideas ENABLE ROW LEVEL SECURITY;

-- Create policies for linkedin_content (public access for this app)
CREATE POLICY "Allow all operations on linkedin_content"
ON public.linkedin_content
FOR ALL
USING (true)
WITH CHECK (true);

-- Create policies for reels_content
CREATE POLICY "Allow all operations on reels_content"
ON public.reels_content
FOR ALL
USING (true)
WITH CHECK (true);

-- Create policies for insta_post_content
CREATE POLICY "Allow all operations on insta_post_content"
ON public.insta_post_content
FOR ALL
USING (true)
WITH CHECK (true);

-- Create policies for general_ideas
CREATE POLICY "Allow all operations on general_ideas"
ON public.general_ideas
FOR ALL
USING (true)
WITH CHECK (true);