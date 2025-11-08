# Gromuse Backend Setup Guide

## Prerequisites
- **Java 21** installed
- **MySQL** database running
- **Maven** (included via wrapper)

## Database Setup

### 1. Create Database
```sql
CREATE DATABASE IF NOT EXISTS gym;
USE gym;
```

The `customer_details` table will be **auto-created** by Spring Boot JPA.

### 2. Configure Database Connection
File: `src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/gym
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

Update the password if needed.

## Running the Backend

### Option 1: Using Maven Wrapper (Recommended)
```bash
# Windows
.\mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw spring-boot:run
```

### Option 2: Using IDE
1. Open the project in **IntelliJ IDEA** or **Eclipse**
2. Run `GymApplication.java`

### Option 3: Using Maven
```bash
mvn spring-boot:run
```

## Verify Backend is Running

The server should start on: **http://localhost:8080**

### Test Endpoints

1. **Test Connection:**
   ```
   GET http://localhost:8080/customer/test
   Response: "Backend is running successfully!"
   ```

2. **Get All Customers:**
   ```
   GET http://localhost:8080/customer
   Response: [...]
   ```

3. **Create Customer:**
   ```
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

## Frontend Integration

The frontend automatically connects to the backend at:
- **Base URL:** `http://localhost:8080`
- **Customer Endpoint:** `http://localhost:8080/customer`

### Check Connection
Open `index.html` in browser and check the console:
- ✅ "Backend connected: Backend is running successfully!"
- ⚠️ "Backend not reachable..." (if backend is not running)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customer/test` | Test connection |
| GET | `/customer` | Get all customers |
| GET | `/customer/{id}` | Get customer by ID |
| POST | `/customer` | Create new customer |
| PUT | `/customer/{id}` | Update customer |
| DELETE | `/customer/{id}` | Delete customer |

## Database Schema

### Table: `customer_details`
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT | Primary Key (Auto-increment) |
| cus_name | VARCHAR | Customer name |
| mobile_no | VARCHAR | Mobile number |
| email | VARCHAR | Email (optional) |
| address | VARCHAR | Delivery address |
| city | VARCHAR | City |
| pincode | VARCHAR | Pincode |

## Troubleshooting

### 1. JAVA_HOME not set
```
Error: The JAVA_HOME environment variable is not defined correctly
```
**Solution:** Set JAVA_HOME to your JDK installation path

### 2. MySQL Connection Failed
```
Error: Communications link failure
```
**Solution:** 
- Ensure MySQL is running
- Verify username/password in application.properties
- Check database exists: `CREATE DATABASE gym;`

### 3. Port 8080 Already in Use
**Solution:** Change port in `application.properties`:
```properties
server.port=8081
```
Also update frontend `API_BASE_URL` in `script.js`

### 4. CORS Errors
**Solution:** Already configured via `@CrossOrigin` and `CorsConfig.java`

## Verify Data in Database

After submitting checkout form:
```sql
USE gym;
SELECT * FROM customer_details;
```

You should see the customer data saved!
