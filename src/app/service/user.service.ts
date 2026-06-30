import { Injectable } from '@angular/core';
import { IresUser, IUser } from '../models/user';
import { Observable, of } from 'rxjs';
import { IresProd } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class UserService {

   usersArr: Array<IUser> = [
  {
    userId: "U101",
    userName: "John Doe",
    userRole: "Frontend Developer",
    profileDescription: "Experienced Angular developer with strong UI skills.",
    profileImage: "data:image/jpeg;base64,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",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "Angular"],
    experience: "1 to 3 Years",
    isActive: true,

    // NEW FIELD
    isAddSame: true,

    address: {
      currentAddress: {
        city: "Hyderabad",
        state: "Telangana",
        country: "India",
        zipCode: "500081"
      },
      permanentAddress: {
        city: "Mumbai",
        state: "Maharashtra",
        country: "India",
        zipCode: "400001"
      }
    }
  },
  {
    userId: "U102",
    userName: "Priya Sharma",
    userRole: "Backend Developer",
    profileDescription: "Node.js and Express developer.",
    profileImage: "data:image/jpeg;base64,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",
    skills: ["Node.js", "Express.js", "MongoDB", "REST API"],
    experience: "3 to 5 Years",
    isActive: true,

    isAddSame: false,

    address: {
      currentAddress: {
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        zipCode: "411001"
      },
      permanentAddress: {
        city: "Nagpur",
        state: "Maharashtra",
        country: "India",
        zipCode: "440001"
      }
    }
  },
  {
    userId: "U103",
    userName: "Rahul Verma",
    userRole: "Full Stack Developer",
    profileDescription: "Works with Angular and Node.js.",
    profileImage: "https://cdn-icons-png.flaticon.com/512/4140/4140061.png",
    skills: ["Angular", "Node.js", "TypeScript", "MongoDB"],
    experience: "5 to 7 Years",
    isActive: false,

    isAddSame: true,

    address: {
      currentAddress: {
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        zipCode: "560001"
      },
      permanentAddress: {
        city: "Mysore",
        state: "Karnataka",
        country: "India",
        zipCode: "570001"
      }
    }
  }
 ];
  constructor() { }

  fetchAlluser():Observable<IUser[]>{
    return of(this.usersArr);
  }

  fetchUserById(id:string):Observable<IUser>{
    let UserObj=this.usersArr.find(t=>t.userId===id)!
    return of(UserObj)
  }

  addUser(user:IUser):Observable<IresUser>{
    this.usersArr.push(user);
    return of({
      msg:`the user with id ${user.userId} is Added Succesfully`,
      data:user
    })
  }

  updatedUser(user:IUser):Observable<IresUser>{
    let getindex=this.usersArr.findIndex(t=>t.userId===user.userId)
    this.usersArr[getindex]=user;
    return of({
      msg:`The user with Id ${user.userId} updated succesfully`,
      data:user
    })

  }

  onRemove(id:string):Observable<IresUser>{
    let getindex=this.usersArr.findIndex(t=>t.userId===id);
   let removeItem= this.usersArr.splice(getindex,1);
   return of({
    msg:`The data with id ${id} is removed Succesfully!!!`,
    data:removeItem[0]
   })
  }
}
