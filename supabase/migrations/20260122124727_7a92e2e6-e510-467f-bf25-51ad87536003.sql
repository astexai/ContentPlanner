-- Create linkedin_content table
CREATE TABLE public.linkedin_content (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    script TEXT,
    created_date DATE NOT NULL DEFAULT CURRENT_DATE,
    posting_date DATE NOT NULL,
    posting_time TIME NOT NULL,
    status TEXT NOT NULL DEFAULT 'Not Posted',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create reels_content table
CREATE TABLE public.reels_content (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    script TEXT,
    created_date DATE NOT NULL DEFAULT CURRENT_DATE,
    posting_date DATE NOT NULL,
    posting_time TIME NOT NULL,
    status TEXT NOT NULL DEFAULT 'Not Created',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create insta_post_content table
CREATE TABLE public.insta_post_content (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    script TEXT,
    created_date DATE NOT NULL DEFAULT CURRENT_DATE,
    posting_date DATE NOT NULL,
    posting_time TIME NOT NULL,
    status TEXT NOT NULL DEFAULT 'Not Designed',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create general_ideas table
CREATE TABLE public.general_ideas (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_linkedin_content_updated_at
BEFORE UPDATE ON public.linkedin_content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_reels_content_updated_at
BEFORE UPDATE ON public.reels_content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_insta_post_content_updated_at
BEFORE UPDATE ON public.insta_post_content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_general_ideas_updated_at
BEFORE UPDATE ON public.general_ideas
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();