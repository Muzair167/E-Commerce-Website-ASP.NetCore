using System.ComponentModel.DataAnnotations;

namespace E_Commerce_Website.Models
{
    public class Product
    {
        [Key]
        public int Product_Id { get; set; }
        public string Product_Name { get; set; }
        public string Product_Price { get; set; }
        public string Product_image{ get; set; }
        public string Product_description { get; set; }
        public int Product_Category_Id{ get; set; }
        public Category Category { get; set; }


    }
}
