# 🔗 Frontend-Backend Integration Guide

## ✅ What's Been Connected

### Frontend (`d:\yo`)
- **Main App:** `index.html` + `script.js`
- **Test Page:** `test-connection.html`
- **API Configuration:** Lines 4-9 in `script.js`

### Backend (`d:\yo\Java\gym`)
- **Controller:** `CustomerController.java` with CORS enabled
- **Model:** `CustomerDetails.java` (JPA Entity)
- **Repository:** `CustomerRepository.java` (Spring Data JPA)
- **Config:** `CorsConfig.java` (Global CORS)
- **Database:** MySQL (`gym` database)

---

## 🚀 Quick Start (3 Steps)

### Step 1: Start MySQL
```sql
CREATE DATABASE IF NOT EXISTS gym;
```

### Step 2: Start Backend
```bash
cd d:\yo\Java\gym
.\start-backend.bat
```
**Or** open `GymApplication.java` in your IDE and run it.

### Step 3: Open Frontend
- **Main App:** Open `d:\yo\index.html` in browser
- **Test Page:** Open `d:\yo\test-connection.html` in browser

---

## 🔄 Data Flow

```
USER FILLS CHECKOUT FORM
        ↓
[Frontend] script.js validates input
        ↓
[Frontend] Sends POST request to http://localhost:8080/customer
        ↓
[Backend] CustomerController receives JSON
        ↓
[Backend] CustomerRepository saves to MySQL
        ↓
[Database] Inserts into customer_details table
        ↓
[Backend] Returns saved customer with auto-generated ID
        ↓
[Frontend] Receives success → Moves to payment step
```

---

## 📡 API Endpoints

All endpoints support CORS and accept/return JSON.

| Method | URL | Purpose |
|--------|-----|---------|
| GET | `http://localhost:8080/customer/test` | Test connection |
| GET | `http://localhost:8080/customer` | Get all customers |
| GET | `http://localhost:8080/customer/{id}` | Get one customer |
| POST | `http://localhost:8080/customer` | Create customer |
| PUT | `http://localhost:8080/customer/{id}` | Update customer |
| DELETE | `http://localhost:8080/customer/{id}` | Delete customer |

---

## 📝 Frontend Code (script.js)

### Configuration (Lines 4-9)
```javascript
const API_BASE_URL = 'http://localhost:8080';
const API_ENDPOINTS = {
  customer: `${API_BASE_URL}/customer`,
  testConnection: `${API_BASE_URL}/customer/test`
};
```

### Connection Test (Lines 12-25)
```javascript
async function testBackendConnection() {
  try {
    const response = await fetch(API_ENDPOINTS.testConnection);
    if (response.ok) {
      console.log('✅ Backend connected');
    }
  } catch (error) {
    console.warn('⚠️ Backend not reachable');
  }
}
```

### Create Customer (Lines 476-482)
```javascript
const response = await fetch(API_ENDPOINTS.customer, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(apiPayload)
});
```

---

## 🎯 Backend Code

### Controller (CustomerController.java)
```java
@RestController
@RequestMapping("/customer")
@CrossOrigin(origins = "*")
public class CustomerController {
    
    @PostMapping
    public CustomerDetails createCustomer(@RequestBody CustomerDetails customer) {
        return customerRepository.save(customer);
    }
}
```

### Model (CustomerDetails.java)
```java
@Entity
@Table(name = "customer_details")
public class CustomerDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String cusName;
    private String mobileNo;
    private String email;
    private String address;
    private String city;
    private String pincode;
}
```

### CORS Configuration (CorsConfig.java)
```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("*")
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*");
            }
        };
    }
}
```

---

## 🧪 Testing the Integration

### Method 1: Use Test Page
1. Open `d:\yo\test-connection.html`
2. Click buttons to test each endpoint
3. View responses in real-time

### Method 2: Use Main App
1. Open `d:\yo\index.html`
2. Open browser console (F12)
3. Should see: `✅ Backend connected: Backend is running successfully!`
4. Add items to cart
5. Go to checkout
6. Fill form and click "Continue to Payment"
7. Check console for success message
8. Verify in MySQL: `SELECT * FROM customer_details;`

### Method 3: Use Browser/Postman
```bash
# Test connection
GET http://localhost:8080/customer/test

# Create customer
POST http://localhost:8080/customer
Content-Type: application/json

{
  "cusName": "John Doe",
  "mobileNo": "9876543210",
  "email": "john@example.com",
  "address": "123 Main St",
  "city": "Mumbai",
  "pincode": "400001"
}
```

---

## ✅ Verification Checklist

- [ ] MySQL is running
- [ ] Database `gym` exists
- [ ] Backend server starts without errors
- [ ] Backend accessible at http://localhost:8080
- [ ] Test endpoint returns: "Backend is running successfully!"
- [ ] Frontend console shows: "✅ Backend connected"
- [ ] Can submit checkout form
- [ ] Data appears in MySQL database
- [ ] No CORS errors in browser console

---

## 🐛 Troubleshooting

### Backend Not Starting
**Error:** `JAVA_HOME not defined`
- Install Java 21
- Set JAVA_HOME environment variable

**Error:** `Port 8080 already in use`
- Change port in `application.properties`: `server.port=8081`
- Update `API_BASE_URL` in `script.js`

### Database Connection Failed
**Error:** `Communications link failure`
- Start MySQL service
- Verify credentials in `application.properties`
- Create database: `CREATE DATABASE gym;`

### CORS Errors
**Error:** `Access-Control-Allow-Origin`
- Already fixed via `@CrossOrigin` and `CorsConfig`
- Clear browser cache and retry

### No Data Saved
- Check backend console for errors
- Verify payload format in browser console
- Check MySQL user permissions
- Ensure `spring.jpa.hibernate.ddl-auto=update` in properties

---

## 📊 Database Schema

Table: **customer_details**
```sql
+------------+--------------+------+-----+---------+----------------+
| Field      | Type         | Null | Key | Default | Extra          |
+------------+--------------+------+-----+---------+----------------+
| id         | bigint       | NO   | PRI | NULL    | auto_increment |
| cus_name   | varchar(255) | YES  |     | NULL    |                |
| mobile_no  | varchar(255) | YES  |     | NULL    |                |
| email      | varchar(255) | YES  |     | NULL    |                |
| address    | varchar(255) | YES  |     | NULL    |                |
| city       | varchar(255) | YES  |     | NULL    |                |
| pincode    | varchar(255) | YES  |     | NULL    |                |
+------------+--------------+------+-----+---------+----------------+
```

---

## 🎉 Success!

Your frontend and backend are now fully integrated! 

**Data flows from:**
- HTML Form → JavaScript → REST API → Spring Boot → MySQL → Database
