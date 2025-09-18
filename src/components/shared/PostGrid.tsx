import React, { useContext, useState } from "react";
import type { Card } from "@/types/Card";
import PostCard from "./PostCard";
import PostModal from "./PostModal";
import { SearchContext } from "@/context/SearchContext";

const PostGrid: React.FC = () => {
  const ctx = useContext(SearchContext);
  const [selectedPost, setSelectedPost] = useState<Card | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  if (!ctx) return null;
  const { filteredPosts, loading, error, refetch } = ctx;

  const handlePostClick = (post: Card) => {
    setSelectedPost(post);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
    document.body.style.overflow = "unset";
  };

  return (
    <>
      {loading && <div className="py-8 text-center">Loading posts…</div>}

      {error && (
        <div className="py-4 text-red-600 text-center">
          {error}{" "}
          <button onClick={() => refetch()} className="ml-2 underline">
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          {filteredPosts.length === 0 ? (
            <div className="py-8 text-center text-gray-500">
              No posts found.
            </div>
          ) : (
            <div className="container max-w-[1160px] mx-auto px-4">
              <div className="flex flex-wrap -mx-3">
                {filteredPosts.map((post: Card) => (
                  <div
                    key={post.title}
                    className="px-3 mb-6 w-full md:w-1/2 lg:w-1/3"
                    /* 
                      w-full -> mobile (1 column)
                      md:w-1/2 -> tablet (2 columns)
                      lg:w-1/3 -> desktop (3 columns)
                    */
                  >
                    <PostCard post={post} onClick={handlePostClick} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <PostModal
        post={selectedPost as Card}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default PostGrid;
