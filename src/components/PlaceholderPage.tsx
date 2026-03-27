interface PlaceholderPageProps {
  title: string;
  description?: string;
}

export function PlaceholderPage({ title, description = "Content coming soon" }: PlaceholderPageProps) {
  return (
    <div className="min-h-[calc(100vh-60px)] flex items-center justify-center p-8">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-bold text-white mb-4">{title}</h1>
        <p className="text-[#E8E0F0] text-lg">{description}</p>
        <div className="mt-8 w-16 h-1 bg-[#C9A84C] mx-auto rounded-full" />
      </div>
    </div>
  );
}
