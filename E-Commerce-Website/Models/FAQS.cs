using System.ComponentModel.DataAnnotations;

namespace E_Commerce_Website.Models
{
    public class FAQS
    {
        [Key]
        public int FAQ_Id { get; set; }
        public string FAQ_Question { get; set; }
        public string FAQ_Answer { get; set; }
    }
}
