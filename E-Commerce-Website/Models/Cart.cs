using System.ComponentModel.DataAnnotations;

namespace E_Commerce_Website.Models
{
    public class Cart
    {
        [Key]
        public int Cart_Id { get; set; }
        public int prod_Id { get; set; }
        public int cust_Id { get; set; }
        public int product_quantity { get; set; }
        public int product_status { get; set; }
    }
}
