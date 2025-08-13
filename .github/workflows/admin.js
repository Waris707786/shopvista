// Admin middleware to check if a user has admin privileges
module.exports = function (req, res, next) {
  // Auth middleware should run before this to set req.user
  if (!req.user) {
    return res.status(401).json({ 
      success: false, 
      message: 'Not authenticated' 
    });
  }
  
  // Check user role
  if (req.user.role !== 'admin') {
    return res.status(403).json({ 
      success: false, 
      message: 'Access denied. Admin privileges required' 
    });
  }
  
  next();
}; 