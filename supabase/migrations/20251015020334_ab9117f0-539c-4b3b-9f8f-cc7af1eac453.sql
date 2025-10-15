-- Create library_documents table for storing educational content
CREATE TABLE public.library_documents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT,
  description TEXT,
  file_url TEXT,
  document_type TEXT NOT NULL,
  category TEXT NOT NULL,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.library_documents ENABLE ROW LEVEL SECURITY;

-- Everyone can view library documents
CREATE POLICY "Anyone can view library documents"
ON public.library_documents
FOR SELECT
USING (true);

-- Only admins can manage library documents
CREATE POLICY "Admins can manage library documents"
ON public.library_documents
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for updated_at
CREATE TRIGGER update_library_documents_updated_at
BEFORE UPDATE ON public.library_documents
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert Bitcoin White Paper as the first entry
INSERT INTO public.library_documents (
  title,
  author,
  description,
  file_url,
  document_type,
  category,
  is_featured
) VALUES (
  'Bitcoin: A Peer-to-Peer Electronic Cash System',
  'Satoshi Nakamoto',
  'The original Bitcoin white paper published on October 31, 2008. This groundbreaking document introduced the concept of a decentralized digital currency system without the need for a trusted third party.',
  'https://bitcoin.org/bitcoin.pdf',
  'whitepaper',
  'blockchain',
  true
);