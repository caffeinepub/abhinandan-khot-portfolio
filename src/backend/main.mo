import Time "mo:core/Time";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let messages = Map.empty<Time.Time, ContactMessage>();
  var visitorCount = 0;

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    let timestamp = Time.now();
    let contactMessage : ContactMessage = {
      name;
      email;
      message;
      timestamp;
    };
    messages.add(timestamp, contactMessage);
    visitorCount += 1;
  };

  public query ({ caller }) func getVisitorCount() : async Nat {
    visitorCount;
  };

  public query ({ caller }) func getAllMessages() : async [ContactMessage] {
    messages.values().toArray();
  };
};
