# Backend Update Instructions for Profile Picture Feature

## Required Changes to Customer Entity

You need to add a `profilePicture` field to your Customer entity in the Spring Boot backend.

### 1. Update Customer.java Entity

Add this field to your `Customer` class:

```java
@Entity
@Table(name = "customers")
public class Customer {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String cusName;
    private String mobileNo;
    private String email;
    private String address;
    private String city;
    private String pincode;
    
    // NEW FIELD - Add this
    @Column(columnDefinition = "LONGTEXT")  // For MySQL to store large base64 strings
    private String profilePicture;
    
    // Getters and Setters
    public String getProfilePicture() {
        return profilePicture;
    }
    
    public void setProfilePicture(String profilePicture) {
        this.profilePicture = profilePicture;
    }
}
```

### 2. Database Migration

If you're using MySQL, run this SQL to add the column:

```sql
ALTER TABLE customers 
ADD COLUMN profile_picture LONGTEXT;
```

If you're using H2 (in-memory), it will auto-create when you restart the application.

### 3. How It Works

- **Frontend**: Converts uploaded image to Base64 string
- **Backend**: Stores Base64 string in database as LONGTEXT
- **Display**: Base64 string is used directly in `<img src="data:image/jpeg;base64,...">`

### 4. Base64 Format

The profilePicture field will contain data like:
```
data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDA...
```

### 5. Size Considerations

- Frontend limits images to 2MB
- Base64 encoding increases size by ~33%
- LONGTEXT in MySQL can store up to 4GB
- Consider adding database indexing on email field for faster lookups

### 6. Testing

After updating the backend:

1. Restart your Spring Boot application
2. Log in to the frontend
3. Click Account button
4. Click the camera icon to upload a profile picture
5. Save the profile
6. Reopen Account - picture should be displayed
7. Check database to verify profilePicture column has base64 data

### 7. Optional Enhancements (Future)

- Compress images on frontend before upload
- Store images in cloud storage (AWS S3, Cloudinary) instead of database
- Add image cropping functionality
- Support multiple image formats with validation
