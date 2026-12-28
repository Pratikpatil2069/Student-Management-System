
package StudentsManagementSystem.UserModel;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Document(collection = "admin")
@Data
public class AdminModel {

    @Id
    private String id;

    private String username;

    private String email;

    private String password;

    private String role;

    private String adminId;
}
