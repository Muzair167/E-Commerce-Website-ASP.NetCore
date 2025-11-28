using E_Commerce_Website.Models;
using Microsoft.AspNetCore.Mvc;

namespace E_Commerce_Website.Controllers
{

    public class CustomerController : Controller

    {
        private myContext _context;
        private IWebHostEnvironment _env;
        public CustomerController(myContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }
        public IActionResult Index()
        {
            List<Category> category = _context.tbl_Category.ToList();
            ViewData["category"] = category;
            ViewBag.checkSession = HttpContext.Session.GetString("customerSession");
            return View();
        }
        [HttpGet]
        public IActionResult CustomerLogin()
        {
            return View();
        }
        [HttpPost]
        public IActionResult CustomerLogin(string CustomerEmail, string CustomerPassword)
        {
            var customer = _context.tbl_Customer.FirstOrDefault(c => c.customer_email == CustomerEmail);
            if (customer != null && customer.customer_password == CustomerPassword)
            {
                HttpContext.Session.SetString("customerSession", customer.customer_id.ToString());
                return RedirectToAction("Index");
            }
            else
            {
                ViewBag.message = "Incorrect Email or Password!";
                return View();
            }
        }

        public IActionResult CustomerRegisteration()
        {

            return View();
        }
        [HttpPost]
        public IActionResult CustomerRegisteration(Customer customer)
        {
            // Ensure required fields are not null
            if (string.IsNullOrWhiteSpace(customer.customer_adress))
            {
                customer.customer_adress = "Not Provided";
            }

            _context.tbl_Customer.Add(customer);
            _context.SaveChanges();

            return RedirectToAction("CustomerLogin");
        }
        public IActionResult Logout()
{
    HttpContext.Session.Remove("customerSession");
    return RedirectToAction("CustomerLogin");
}

        public IActionResult CustomerProfile()
        {
            if (string.IsNullOrEmpty(HttpContext.Session.GetString("customerSession")))
            {
                return RedirectToAction("CustomerLogin");
            }

            List<Category> category = _context.tbl_Category.ToList();
            ViewData["category"] = category;

            var customerId = HttpContext.Session.GetString("customerSession");
            var customer = _context.tbl_Customer
                .FirstOrDefault(c => c.customer_id == int.Parse(customerId));

            return View(customer);
        }
        [HttpPost]
        public IActionResult updateCustomerProfile (Customer customer)
        {  
            _context.tbl_Customer.Update(customer);
            _context.SaveChanges();
            return RedirectToAction("CustomerProfile");
        }
     [HttpPost]
public IActionResult ChangeProfileImage(int customer_id, IFormFile customer_image)
{
    if (customer_image != null && customer_image.Length > 0)
    {
        // Save image to wwwroot/Customer_image
        string uploadsFolder = Path.Combine(_env.WebRootPath, "Customer_image");
        if (!Directory.Exists(uploadsFolder))
        {
            Directory.CreateDirectory(uploadsFolder);
        }

        string fileName = Path.GetFileName(customer_image.FileName);
        string filePath = Path.Combine(uploadsFolder, fileName);

        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            customer_image.CopyTo(stream);
        }

        // Fetch existing customer record
        var dbCustomer = _context.tbl_Customer.FirstOrDefault(c => c.customer_id == customer_id);
        if (dbCustomer != null)
        {
            dbCustomer.customer_image = fileName;
            _context.tbl_Customer.Update(dbCustomer);
            _context.SaveChanges();
        }
        else
        {
            // Handle if no record found (optional)
            TempData["Error"] = "Customer not found!";
        }
    }

    return RedirectToAction("CustomerProfile", new { id = customer_id });
}
        public IActionResult FeedBack()
        {

            List<Category> category = _context.tbl_Category.ToList();
            ViewData["category"] = category;
            return View();
        }
        [HttpPost]
        public IActionResult FeedBack(Feedback feedback)
        {
            TempData["messege"] = "Thanks for your FeedBack";
            _context.tbl_Feedback.Add(feedback);
            _context.SaveChanges(true);
            return RedirectToAction("FeedBack");
        }


    }
}