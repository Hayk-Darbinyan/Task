import type { Card } from "@/types/Card";
import close from "@/assets/x.svg";

interface PostModalProps {
  post: Card;
  isOpen: boolean;
  onClose: () => void;
}

const PostModal: React.FC<PostModalProps> = ({ post, isOpen, onClose }) => {
  if (!isOpen || !post) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-transparent backdrop-brightness-75 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200 z-10"
        >
        <img src={close} alt="Close" className="w-5 h-5" />
        </button>

        <div className="p-8">
          <div className="w-full h-80 mb-6 rounded-lg overflow-hidden">
            <img
              src={post.img_2x}
              alt={post.title}
              className="w-full h-full object-fill"
            />
          </div>

          <div className="mb-4">
            <p className="font-bold text-sm text-[#EB0028] uppercase tracking-wide">
              {post.tags}
            </p>
          </div>

          <h1 className="font-bold text-4xl leading-tight mb-6 text-gray-900">
            {post.title}
          </h1>

          <div className="mb-8 pb-6 border-b border-gray-200">
            <p className="text-sm flex items-center gap-3 text-gray-600">
              <span className="font-medium text-black">{post.autor}</span>
              <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
              <span>{post.date}</span>
              <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
              <span>{post.views}</span>
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            {post.text.split("\n\n").map((paragraph, index) => (
              <p
                key={index}
                className="text-gray-700 leading-relaxed mb-6 text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostModal;
