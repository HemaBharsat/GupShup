// Only the authenticated account can select the document to update.
function updateProfilePhoto(User) {
  return async (req, res, next) => {
    if (!req.user?._id) return res.status(401).json({ message: "Sign in again" });
    const pic = req.body?.pic;
    let url;
    try {
      if (typeof pic !== "string" || pic.length > 2048) throw new TypeError();
      url = new URL(pic);
      if (url.origin !== "https://res.cloudinary.com" || url.username || url.password ||
          !url.pathname.startsWith("/dow3bm9uo/image/upload/") ||
          url.pathname.endsWith("/")) throw new TypeError();
    } catch {
      return res.status(400).json({ message: "Select a valid uploaded image" });
    }

    try {
      const updated = await User.findByIdAndUpdate(
        req.user._id, { $set: { pic: url.href } }, { new: true, runValidators: true }
      );
      if (!updated) return res.status(404).json({ message: "Account unavailable" });
      return res.json({ pic: updated.pic });
    } catch (err) {
      return next(err);
    }
  };
}

module.exports = updateProfilePhoto;
