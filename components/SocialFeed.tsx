import Image from "next/image";

// Replace with the Risolt Diamond Instagram handle and address.
const HANDLE = "@risoltdiamond";
const PROFILE = "https://www.instagram.com/";

// To play a reel, add video: "/social/name.mp4" (put the file in public/social). The image is then its cover.
const POSTS: { image: string; alt: string; video?: string; href?: string }[] = [
  { image: "/categories/rings.jpg", alt: "Stacked gold rings on a model's hand" },
  { image: "/categories/necklaces.jpg", alt: "Pearl and gold tassel necklace" },
  { image: "/ancient/model-1.webp", alt: "Gold bracelet worn with an olive branch" },
  { image: "/categories/earrings.jpg", alt: "Long gold chandelier earrings" },
];

export default function SocialFeed() {
  return (
    <section aria-labelledby="social-title" className="bg-[#f7f4f1] px-5 py-16 text-[#0f2133] lg:px-16 lg:py-24">
      <div className="mx-auto wide:max-w-[1260px]">
        <h2 id="social-title" className="text-[2rem] wide:text-[2.25rem]">Discover on Social</h2>
        <a href={PROFILE} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm hover:text-gold">
          {HANDLE}
        </a>

        {/* Swipes sideways on phones; four across on larger screens. */}
        <ul className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto lg:grid lg:grid-cols-4">
          {POSTS.map((post) => (
            <li key={post.image} className="w-[70%] shrink-0 snap-start sm:w-[40%] lg:w-auto">
              <a
                href={post.href ?? PROFILE}
                target="_blank"
                rel="noreferrer"
                aria-label={`${post.alt}, view on Instagram`}
                className="group relative block aspect-[9/16] overflow-hidden bg-black"
              >
                {post.video ? (
                  <video src={post.video} poster={post.image} autoPlay muted loop playsInline preload="metadata" className="size-full object-cover" />
                ) : (
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 70vw"
                    className="object-cover transition duration-700 group-hover:scale-110 motion-reduce:transition-none"
                  />
                )}

                {/* Instagram icon appears over a light shade on hover */}
                <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M17.5 6.5h.01" strokeLinecap="round" strokeWidth="2.5" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
