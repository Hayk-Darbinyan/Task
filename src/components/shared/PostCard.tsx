import type { Card } from "@/types/Card";

interface PostCardProps {
  post: Card;
  onClick: (post: PostCardProps["post"]) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => {
  const handleClick = (): void => {
    onClick(post);
  };
  return (
    <div
      className="flex flex-col gap-4 cursor-pointer m-auto"
      onClick={handleClick}
    >
      <div className="w-full h-[230px]">
        <img
          src={post.img}
          srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="w-full flex flex-col gap-4">
        <div>
          <p className="font-bold text-[0.813rem] text-[#EB0028] leading-[0.813rem]">
            {post.tags}
          </p>
        </div>
        <div>
          <p className="font-bold text-2xl leading-7.5">{post.title}</p>
        </div>
        <div>
          <p className="flex items-center gap-2 text-xs leading-3">
            <span className="font-medium text-[#000000]">{post.autor}</span>
            <span className="w-[0.188rem] h-[0.188rem] bg-[#D7D7D7] rounded"></span>
            <span className="font-normal text-[#9B9B9B]">{post.date}</span>
            <span className="w-[0.188rem] h-[0.188rem] bg-[#D7D7D7] rounded-full"></span>
            <span className="font-normal text-[#9B9B9B]">
              {post.views} Views
            </span>
          </p>
        </div>
        <div>
          <p className="font-normal text-[0.875rem] leading-5 text-[#929292]">
            {post.text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
