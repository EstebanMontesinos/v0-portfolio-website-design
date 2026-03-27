-- Create recommendations table for storing visitor testimonials
CREATE TABLE IF NOT EXISTS public.recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  content TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.recommendations ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert recommendations (for the public submission form)
CREATE POLICY "Anyone can submit recommendations" 
  ON public.recommendations 
  FOR INSERT 
  WITH CHECK (true);

-- Only show approved recommendations publicly
CREATE POLICY "Anyone can view approved recommendations" 
  ON public.recommendations 
  FOR SELECT 
  USING (status = 'approved');

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_recommendations_status ON public.recommendations(status);
CREATE INDEX IF NOT EXISTS idx_recommendations_created_at ON public.recommendations(created_at DESC);
