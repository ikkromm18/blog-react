const PostItem = ({ posts, HandleDelete }) => {
  return (
    <>
      {posts.map((post) => (
        <div key={post.id} className="px-28 py-8 bg-white mt-2">
          <div className="flex justify-between items-start ">
            <div className="">
              <h2 className="font-bold text-2xl text-green-600">
                {post.title}
              </h2>
              <small className="text-gray-500">{post.created_at}</small>
            </div>
            <button
              onClick={() => HandleDelete(post.id)}
              className="p-1 bg-red-600 text-white rounded"
            >
              x
            </button>
          </div>
          <p className="mt-2 text-sm">{post.body}</p>
        </div>
      ))}
    </>
  );
};

export default PostItem;
