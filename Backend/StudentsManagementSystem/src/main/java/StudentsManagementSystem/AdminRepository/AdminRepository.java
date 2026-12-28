
package StudentsManagementSystem.AdminRepository;

import org.springframework.data.mongodb.repository.MongoRepository;

import StudentsManagementSystem.UserModel.AdminModel;

public interface AdminRepository extends MongoRepository<AdminModel, String> {

    AdminModel findByUsername(String username);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);
}
