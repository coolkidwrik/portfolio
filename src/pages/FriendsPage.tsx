import { FaExternalLinkAlt } from "react-icons/fa";
import PageTransition from "../utils/pageTransition";
import Header from "../utils/header";
import Footer from "../utils/footer";
import { usePageTitle } from "../utils/usePageTitle";
import { friends } from "../data/friends";

// "example.com" from "https://www.example.com/portfolio", shown under each name.
const displayDomain = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

// Friends' portfolio sites. Linked from the footer (not the header, which stays
// focused on About Me, Experiences, Projects and Résumé). The list itself lives in
// src/data/friends.ts.
const FriendsPage = () => {
  usePageTitle("Friends");

  return (
    <PageTransition>
      <div className="page-content overflow-x-hidden pb-20 sm:pb-24">
        <Header />
        <main id="main-content" tabIndex={-1} className="outline-none">
          <div className="w-full px-4 sm:px-[10%] mt-[6.5rem] md:mt-[5.5rem] lg:mt-[6rem] text-white">
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <h1 className="title">Friends</h1>
              <p className="content-text mt-2 max-w-2xl text-gray-300">
                Portfolios from friends I've studied and built things with. Go check out their work!
              </p>
            </div>
          </div>

          <div className="w-full px-4 sm:px-[10%] mt-10 text-white">
            {friends.length === 0 ? (
              <p className="text-gray-400">More coming soon.</p>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {friends.map((friend) => (
                  <li key={friend.url}>
                    {/* The whole card is one link. Its accessible name is the card's text,
                        e.g. "Friend One, Backend developer, example.com, opens in new tab". */}
                    <a
                      href={friend.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col rounded-xl border border-white/10 bg-[#0b0f14] p-5 text-left
                                 text-white transition-colors hover:border-[#02a5c5]/70 hover:text-white
                                 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02a5c5]"
                    >
                      <h2 className="text-xl font-semibold">{friend.name}</h2>
                      {friend.tagline && <p className="mt-1 text-sm text-gray-300">{friend.tagline}</p>}
                      {/* mt-auto keeps the domain at the bottom, so cards in a row line up
                          whether or not they have a tagline */}
                      <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm text-[#02a5c5] group-hover:text-[#2cc4e2]">
                        {displayDomain(friend.url)}
                        <FaExternalLinkAlt aria-hidden="true" className="text-[0.75em]" />
                        <span className="sr-only">, opens in new tab</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </PageTransition>
  );
};

export default FriendsPage;