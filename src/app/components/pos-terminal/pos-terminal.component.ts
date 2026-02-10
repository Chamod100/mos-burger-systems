import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar.component'; // Navbar එක import කරන්න

@Component({
  selector: 'app-pos-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent], // NavbarComponent එක මෙතනට දාන්න
  templateUrl: './pos-terminal.component.html'
})
export class PosTerminalComponent {
  searchTerm: string = '';
  selectedCategory: string = 'All';
  isCartOpen: boolean = false;
  categories = ['All', 'Burgers', 'Rice', 'Pasta', 'Drinks'];

  allItems = [
    { id: 'B01', name: 'Classic Beef', price: 950, category: 'Burgers', rating: '4.8', image: 'https://pngimg.com/d/burger_sandwich_PNG4135.png' },
    { id: 'B06', name: 'Tower Burger', price: 1450, category: 'Burgers', rating: '4.9', image: 'https://pngimg.com/d/burger_sandwich_PNG4131.png' },
    { id: 'B01', name: 'Classic Beef', price: 950, category: 'Burgers', rating: '4.8', image: 'https://pngimg.com/d/burger_sandwich_PNG4135.png' },
    { id: 'B02', name: 'Zinger Chicken', price: 850, category: 'Burgers', rating: '4.9', image: 'https://pngimg.com/d/burger_sandwich_PNG4114.png' },
    { id: 'B03', name: 'Mushroom Veg', price: 750, category: 'Burgers', rating: '4.5', image: 'https://pngimg.com/d/burger_sandwich_PNG4133.png' },
    { id: 'B04', name: 'Double Cheese', price: 1200, category: 'Burgers', rating: '5.0', image: 'https://pngimg.com/d/burger_sandwich_PNG4125.png' },
    { id: 'B05', name: 'Crispy Fish', price: 890, category: 'Burgers', rating: '4.6', image: 'https://pngimg.com/d/burger_sandwich_PNG4121.png' },
    { id: 'B06', name: 'Mutton Burger', price: 1450, category: 'Burgers', rating: '4.7', image: 'https://burgerrecipes.sfo3.digitaloceanspaces.com/wp-content/uploads/2025/07/02122141/Homemade-KFC-Style-Tower-Burger2.png' },
    { id: 'B07', name: 'BBQ Beef Bacon', price: 1350, category: 'Burgers', rating: '4.8', image: 'https://pngimg.com/d/burger_sandwich_PNG4145.png' },
    { id: 'B08', name: 'Hawaiian Chicken', price: 980, category: 'Burgers', rating: '4.4', image: 'https://pngimg.com/d/burger_sandwich_PNG4152.png' },
    { id: 'B09', name: 'Paneer Tikka', price: 820, category: 'Burgers', rating: '4.3', image: 'https://pngimg.com/d/burger_sandwich_PNG4161.png' },
    { id: 'B10', name: 'Ultimate Monster', price: 1850, category: 'Burgers', rating: '5.0', image: 'https://pngimg.com/d/burger_sandwich_PNG4125.png' },

    { id: 'R01', name: 'Seafood Fried Rice', price: 1100, category: 'Rice', rating: '4.8', image: 'https://scontent.fcmb11-3.fna.fbcdn.net/v/t51.75761-15/468581242_17979146675789730_6633483608649049661_n.jpg?stp=dst-jpegr_p180x540_tt6&_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=ivLSCIMXR0wQ7kNvwG5ihwn&_nc_oc=AdkCklJrWTwH1nAbU0Ka4A-dGQwrQXsTn7IPNEgHH2pYSRHKHIBi29fG4ku_iVEjNHlkGmuOrDeTetmy-i6IVhdr&_nc_zt=23&se=-1&_nc_ht=scontent.fcmb11-3.fna&_nc_gid=DIH3vTGrEsQXExWxGOXUiw&oh=00_AfvFp3JM3WfzSWbdRZIouj8UYa9br3eHmnF-TqZH9aITZA&oe=698C76AB' },
    { id: 'R02', name: 'Chicken Biryani', price: 1250, category: 'Rice', rating: '4.9', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5aumqoMB-pbupHq6l3tfYD1bRyaYky0om8g&s' },
    { id: 'R03', name: 'Thai Basil Rice', price: 950, category: 'Rice', rating: '4.5', image: 'https://thechutneylife.com/wp-content/uploads/2021/03/Thaibasilfriedrice-reshoot-3-scaled.jpg' },
    { id: 'R04', name: 'Mixed Fried Rice', price: 1350, category: 'Rice', rating: '4.7', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8wUuko5-nh5T6Y1hoQb8c7MVhA2fT9t6aDfmFhhPpmA&s' },
    { id: 'R05', name: 'Egg Fried Rice', price: 800, category: 'Rice', rating: '4.3', image: 'https://stretchrecipes.com/wp-content/uploads/2024/06/best-rice-for-breakfast-720x720.jpg' },
    { id: 'R06', name: 'Nasi Goreng', price: 1400, category: 'Rice', rating: '4.9', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkrILYTPmy6Xs3pd-aLa2fnTD6jDl070kJFg&s' },
    { id: 'R07', name: 'Mongolian Rice', price: 1200, category: 'Rice', rating: '4.6', image: 'https://img.taste.com.au/LHxWya7J/w1200-h1200-cfill-q80/taste/2024/08/quick-mongolian-beef-fried-rice-in-bowl-201667-1.jpg' },
    { id: 'R08', name: 'Veg Fried Rice', price: 750, category: 'Rice', rating: '4.2', image: 'https://www.grandchancellor.lk/wp-content/uploads/2021/11/013-450x450.jpg' },
    { id: 'R09', name: 'Spicy Prawn Rice', price: 1550, category: 'Rice', rating: '4.8', image: 'https://savvybites.co.uk/wp-content/uploads/2021/04/Prawn-Rice-5-of-6.jpg' },
    { id: 'R10', name: 'Chicken Teriyaki Rice', price: 1050, category: 'Rice', rating: '4.7', image: 'https://cookingformysoul.com/wp-content/uploads/2021/08/chicken-teriyaki-bowls-featured.jpg' },

    { id: 'P01', name: 'Creamy Carbonara', price: 1100, category: 'Pasta', rating: '4.7', image: 'https://www.tasteofhome.com/wp-content/uploads/2018/01/Fettuccine-Carbonara_EXPS_FT24_175448_ST_0405_2.jpg' },
    { id: 'P02', name: 'Spicy Arrabbiata', price: 950, category: 'Pasta', rating: '4.6', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQviPLTkAnAdR5vtlMDKkP1pdTIgg3qjPTy1A&s' },
    { id: 'P03', name: 'Chicken Alfredo', price: 1300, category: 'Pasta', rating: '4.9', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6EbgBHntwmFGAq91RhcRYcPct--heNZET2Q&s' },
    { id: 'P04', name: 'Beef Lasagna', price: 1500, category: 'Pasta', rating: '5.0', image: 'https://asset.slimmingworld.co.uk/content/media/21057/lasagne-campaign-recipe.jpg?v1=JGXiore20qg9NNIj0tmc3TKfKw-jr0s127JqqpCA2x7sMviNgcAYh1epuS_Lqxebn9V_qusKHfwbF7MOUrAPptzBhXIUL1Xnq2Mmdvx4fOk&width=1200&height=630' },
    { id: 'P05', name: 'Mac & Cheese', price: 850, category: 'Pasta', rating: '4.4', image: 'https://broccyourbody.com/wp-content/uploads/2023/11/butternut-squash-mac-n-cheese.jpeg' },
    { id: 'P06', name: 'Spaghetti Bolognese', price: 1200, category: 'Pasta', rating: '4.8', image: 'https://www.preciouscore.com/wp-content/uploads/2024/06/Spaghetti-Bolognese-Chicken.jpg' },
    { id: 'P07', name: 'Pesto Pasta', price: 1000, category: 'Pasta', rating: '4.5', image: 'https://platein28.com/wp-content/uploads/2022/05/pesto-pasta-with-veggies-final-2.jpg' },

    { id: 'D01', name: 'Iced Coffee', price: 450, category: 'Drinks', rating: '4.8', image: 'https://frostingandfettuccine.com/wp-content/uploads/2022/12/Caramel-Iced-Coffee-6.jpg' },
    { id: 'D02', name: 'Strawberry Mojito', price: 550, category: 'Drinks', rating: '4.7', image: 'https://pngimg.com/d/cocktail_PNG116.png' },
    { id: 'D03', name: 'Chocolate Shake', price: 650, category: 'Drinks', rating: '4.9', image: 'https://tiimg.tistatic.com/fp/1/008/123/premium-ready-to-drink-chocolate-milk-shakes-026.jpg' },
    { id: 'D04', name: 'Lime Juice', price: 300, category: 'Drinks', rating: '4.3', image: 'https://wanderlustandwellness.org/wp-content/uploads/2020/01/key-lime-lacroix-cocktail-6-735x1103.jpg' },
    { id: 'D05', name: 'Classic Cola', price: 200, category: 'Drinks', rating: '4.5', image: 'https://pngimg.com/d/coca_cola_PNG8911.png' },
    { id: 'D06', name: 'Orange Juice', price: 350, category: 'Drinks', rating: '4.6', image: 'https://rozalinarestaurant.ae/cdn/shop/products/photo-1600271886742-f049cd451bba.jpg?v=1644830627' },
    { id: 'D07', name: 'Blue Lagoon', price: 600, category: 'Drinks', rating: '4.8', image: 'https://cdn.twistandtoast.com/uploads/2023/11/A_blue-lagoon-cocktail-Feature_1.jpg' },
    { id: 'D08', name: 'Vanilla Shake', price: 650, category: 'Drinks', rating: '4.7', image: 'https://ohsodelicioso.com/wp-content/uploads/2022/03/CakeShake-7.jpg' },
    { id: 'D09', name: 'Iced Tea', price: 300, category: 'Drinks', rating: '4.2', image: 'https://pngimg.com/d/tea_PNG16905.png' },
    { id: 'D10', name: 'Hot Chocolate', price: 500, category: 'Drinks', rating: '4.9', image: 'https://www.shakedrinkrepeat.com/wp-content/uploads/2022/12/crockpot-hot-chocolate-6.jpg' },

    { id: 'S01', name: 'French Fries', price: 400, category: 'Sides', rating: '4.5', image: 'https://www.thegraciouspantry.com/wp-content/uploads/2024/09/french-fries-.jpg' },
    { id: 'S02', name: 'Onion Rings', price: 450, category: 'Sides', rating: '4.3', image: 'https://kristineskitchenblog.com/wp-content/uploads/2022/03/crispy-air-fryer-onion-rings-recipe-0775.jpg' },
    { id: 'S03', name: 'Nuggets', price: 550, category: 'Sides', rating: '4.7', image: 'https://www.a2zshoppy.com/media/image?path=uploads/media/2025/chickennuggets_a2z_shoppy.jpg&width=900&quality=80' }

  ];

filteredItems: any[] = [];
  cart: any[] = [];
  total: number = 0;

  ngOnInit() {
    this.applyFilters(); // පද්ධතිය ආරම්භයේදී දත්ත පූරණය කරයි
  }

  // --- Search & Filter Logic ---
  onSearchChange() {
    this.applyFilters();
  }

  filterByCategory(cat: string) {
    this.selectedCategory = cat;
    this.applyFilters();
  }

  applyFilters() {
    // Category සහ Search Term දෙකම මත පදනම්ව පෙරීම සිදු කරයි
    this.filteredItems = this.allItems.filter(item => {
      const matchesCategory = this.selectedCategory === 'All' || item.category === this.selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }

  toggleCart() {
    this.isCartOpen = !this.isCartOpen;
  }

  addToCart(item: any) {
    const existing = this.cart.find(i => i.id === item.id);
    if (existing) {
      existing.qty++;
    } else {
      this.cart.push({ ...item, qty: 1 });
    }
    this.calculateTotal();
  }

  removeFromCart(index: number) {
    if (this.cart[index].qty > 1) {
      this.cart[index].qty--;
    } else {
      this.cart.splice(index, 1);
    }
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  }
}