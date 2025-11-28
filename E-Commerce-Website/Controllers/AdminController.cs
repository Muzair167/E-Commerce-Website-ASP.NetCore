using E_Commerce_Website.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace E_Commerce_Website.Controllers
{
    public class AdminController : Controller
    {
        private myContext _context;
        private IWebHostEnvironment _env;
        public AdminController(myContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }
        public IActionResult Index()
        {
            string admin_session = HttpContext.Session.GetString("Admin_Session");
            if (admin_session != null)
            {
                return View();
            }
            else
            {
                return RedirectToAction("Login");
            }
        }
        public IActionResult Login()
        {
            return View();
        }
        [HttpPost]
        public IActionResult Login(string AdminEmail, string AdminPassword)
        {
            var row = _context.tbl_Admin.FirstOrDefault(a => a.admin_email == AdminEmail);
            if (row != null && row.admin_password == AdminPassword)
            {

                HttpContext.Session.SetString("Admin_Session", row.admin_id.ToString());
                return RedirectToAction("Index");

            }
            else
            {
                ViewBag.message = "Incorrect Passwor or Email";
                return View();
            }
        }
        public IActionResult Logout()
        {
            HttpContext.Session.Remove("Admin_Session");
            return RedirectToAction("Login");
        }
        public IActionResult Profile()
        {
            var AdminId = HttpContext.Session.GetString("Admin_Session");
            var row = _context.tbl_Admin.Where(a => a.admin_id == int.Parse(AdminId)).ToList();
            return View(row);
        }
        [HttpPost]
        public IActionResult Profile(Admin admin)
        {
            _context.tbl_Admin.Update(admin);
            _context.SaveChanges();
            return RedirectToAction("Profile");
        }
        [HttpPost]
        public IActionResult ChangeProfileImage(IFormFile admin_image, Admin admin)
        {
            if (admin_image != null && admin_image.Length > 0)
            {
                // build path
                string imagePath = Path.Combine(_env.WebRootPath, "Admin_image", admin_image.FileName);

                // save file safely
                using (var stream = new FileStream(imagePath, FileMode.Create))
                {
                    admin_image.CopyTo(stream);
                }

                // fetch record from DB
                var dbAdmin = _context.tbl_Admin.FirstOrDefault(a => a.admin_id == admin.admin_id);
                if (dbAdmin != null)
                {
                    dbAdmin.admin_image = admin_image.FileName;
                    _context.tbl_Admin.Update(admin);
                    _context.SaveChanges();
                }
            }

            return RedirectToAction("Profile");
        }

        public IActionResult FecthCustomer()
        {

            return View(_context.tbl_Customer.ToList());

        }
        public IActionResult DetailCustomer(int id)
        {

            return View(_context.tbl_Customer.FirstOrDefault(a => a.customer_id == id));
        }
        public IActionResult UpdateCustomer(int id)
        {

            return View(_context.tbl_Customer.Find(id));
        }
        [HttpPost]

        public IActionResult UpdateCustomer(Customer customer, IFormFile customer_image)
        {
            if (customer_image != null && customer_image.Length > 0)
            {
                // Save image to wwwroot/Customer_image
                string imagePath = Path.Combine(_env.WebRootPath, "Customer_image", customer_image.FileName);

                using (var stream = new FileStream(imagePath, FileMode.Create))
                {
                    customer_image.CopyTo(stream);
                }

                // Update customer's image field
                customer.customer_image = customer_image.FileName;
            }

            // Update customer in DB
            _context.tbl_Customer.Update(customer);
            _context.SaveChanges();

            return RedirectToAction("FecthCustomer"); // ✅ Redirect after save
        }
        public IActionResult DeletePermission(int id)
        {
            return View(_context.tbl_Customer.FirstOrDefault(a => a.customer_id == id));

        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Delete(int id)
        {
            var customer = _context.tbl_Customer.Find(id);

            if (customer == null)
            {
                return NotFound();
            }

            _context.tbl_Customer.Remove(customer);
            _context.SaveChanges();

            return RedirectToAction("FecthCustomer");
        }

        //Category----
        public IActionResult FetchCategory()
        {
            var fetch = _context.tbl_Category.ToList();
            return View(fetch);

        }
        public IActionResult AddCategory()
        {

            return View();

        }
        [HttpPost]
        public IActionResult AddCategory(Category cat)
        {
            _context.tbl_Category.Add(cat);
            _context.SaveChanges();
            return RedirectToAction("FetchCategory");

        }
        public IActionResult UpdateCategory(int id)
        {
            var category = _context.tbl_Category.Find(id);
            return View(category);

        }
        [HttpPost]
        public IActionResult UpdateCategory(Category cat)
        {

            _context.tbl_Category.Update(cat);
            _context.SaveChanges();
            return RedirectToAction("FetchCategory");
        }
        public IActionResult DeletePermissioCategory(int id)
        {
            var category = _context.tbl_Category.FirstOrDefault(a => a.Category_Id == id);
            if (category == null)
            {

                return NotFound();


            }

            return View(category);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult DeleteCategory(int id)
        {
            var category = _context.tbl_Category.Find(id);

            if (category == null)
            {
                return NotFound();
            }

            _context.tbl_Category.Remove(category);
            _context.SaveChanges();

            return RedirectToAction("FetchCategory");
        }


        //Product
        public IActionResult FetchProduct()
        {
            var fetch = _context.tbl_Product.ToList();
            return View(fetch);

        }
        [HttpGet]
        public IActionResult AddProduct()
        {
            List<Category> categories = _context.tbl_Category.ToList();
            ViewData["category"] = categories;
            return View();

        }
        [HttpPost]
        public IActionResult AddProduct(Product prod, IFormFile Product_image)
        {

            string imageName = Path.GetFileName(Product_image.FileName);
            string imagePath = Path.Combine(_env.WebRootPath, "Product_image", imageName);
            FileStream fs = new FileStream(imagePath, FileMode.Create);
            Product_image.CopyTo(fs);
            prod.Product_image = imageName;
            _context.tbl_Product.Add(prod);
            _context.SaveChanges();
            return RedirectToAction("FetchProduct");
        }
        public IActionResult ProductDetail(int id)
        {
            var product = _context.tbl_Product
                .Include(p => p.Category)
                .FirstOrDefault(p => p.Product_Id == id);

            if (product == null)
            {
                return NotFound();
            }

            return View(product);
        }

        public IActionResult DeletePermissionProduct(int id)
        {
            var product = _context.tbl_Product.FirstOrDefault(p => p.Product_Id == id);
            if (product == null)
            {

                return NotFound();


            }

            return View(product);
        }
        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult DeleteProduct(int id)
        {
            var product = _context.tbl_Product.Find(id);

            if (product == null)
            {
                return NotFound();
            }

            _context.tbl_Product.Remove(product);
            _context.SaveChanges();

            return RedirectToAction("FetchProduct");
        }
        public IActionResult UpdateProduct(int id)
        {
            List<Category> categories = _context.tbl_Category.ToList();
            ViewData["category"] = categories;
            var product = _context.tbl_Product.Find(id);
            ViewBag.selectedCategoryId = product.Product_Category_Id;
            return View(product);

        }
        [HttpPost]
        public IActionResult UpdateProduct(Product product)
        {

            _context.tbl_Product.Update(product);
            _context.SaveChanges();
            return RedirectToAction("FetchProduct");
        }
        [HttpPost]
        public IActionResult ChangeProductImage(IFormFile Product_image, Product product)
        {
            if (Product_image != null && Product_image.Length > 0)
            {
                // build path
                string imagePath = Path.Combine(_env.WebRootPath, "Product_image", Product_image.FileName);

                // save file safely
                using (var stream = new FileStream(imagePath, FileMode.Create))
                {
                    Product_image.CopyTo(stream);
                }

                // fetch record from DB
                var dbProduct = _context.tbl_Product.FirstOrDefault(p => p.Product_Id == product.Product_Id);
                if (dbProduct != null)
                {
                    dbProduct.Product_image = Product_image.FileName;
                    _context.SaveChanges();
                }
            }

            return RedirectToAction("FetchProduct");
        }
        public IActionResult FecthFeedback()
        {
            
            return View(_context.tbl_Feedback.ToList());
        }
        public IActionResult DeletePermissionFeedback(int id)
        {
            var feedback = _context.tbl_Feedback.FirstOrDefault(f => f.Id == id);
            if (feedback == null)
            {

                return NotFound();


            }

            return View(feedback);
        }
        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult DeleteFeedBack(int id)
        {
            
            var feedback = _context.tbl_Feedback.Find(id);

            if (feedback == null)
            {
                return NotFound();
            }

            _context.tbl_Feedback.Remove(feedback);
            _context.SaveChanges();

            return RedirectToAction("FecthFeedback");
        }


    }
}
 


