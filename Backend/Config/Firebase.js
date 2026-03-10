const admin = require("firebase-admin");
// const serviceAccount = require("./serviceAcc.json");
const bcrypt = require("bcryptjs");


admin.initializeApp({
  credential: admin.credential.cert({
    type: "service_account",
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKeyId: process.env.FIREBASE_PRIVATE_KEY_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    clientId: process.env.FIREBASE_CLIENT_ID,
    authProviderX509CertUrl: process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
    clientX509CertUrl: process.env.FIREBASE_CLIENT_X509_CERT_URL,
    universeDomain: process.env.FIREBASE_UNIVERSE_DOMAIN
  })
});

const database = admin.firestore();

const checkUserLogin = async (email, password, role) => {
  try {
    const snapshot = await database
      .collection("users")
      .where("email", "==", email)
      .where("role", "==", role)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return null;
    }

    const userDoc = snapshot.docs[0];
    const user = userDoc.data();

    const isMatch = await bcrypt.compare(password, user.password);

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }

    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid password" });
    }

    console.log("user", isMatch, user);
    if (!user.status) {
      return res
        .status(400)
        .json({ success: false, message: "User account is inactive" });
    }

    return {
      success: true,
      message: "Login successful",
      data: {
        userId: userDoc.id,
        name: user.name,
        email: user.email,
        role: user.role,
        access: user.access,
        status: user.status,
        organizationId: user.organizationId,
      },
    };
  } catch (error) {
    console.error("DB Login Error:", error);
    return { success: false, message: "Invalid email or password" };
  }
};

const createUser = async (
  name,
  email,
  password,
  role,
  organizationId,
  access,
  status,
  tokenJson,
) => {
  try {
    const organizationCheck = await database
      .collection("organization")
      .where(admin.firestore.FieldPath.documentId(), "==", organizationId)
      .limit(1)
      .get();

    if (organizationCheck.empty) {
      return {
        status: false,
        message: "OrganizationId does not exist",
      };
    }

    const existingUser = await database
      .collection("users")
      .where("email", "==", email)
      .limit(1)
      .get();

    const userDoc = existingUser?.docs[0];
    const user = userDoc?.data();

    if (user) {
      return {
        status: false,
        message: "Email already exists",
      };
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUserRef = await database.collection("users").add({
      name: name,
      email: email,
      password: hashedPassword,
      role: role,
      organizationId: organizationId,
      access: access,
      status: status,
      createBy: tokenJson?.userId || null,
      createByName: tokenJson?.name || null,
      createDate: new Date(),
    });

    return {
      status: true,
      message: "User created successfully",
      data: {
        id: newUserRef.id,
        name,
        email,
        role,
        organizationId,
        access,
        status,
      },
    };
  } catch (error) {
    console.error("Create User DB Error:", error);

    return {
      status: false,
      message: "Error creating user",
      error: error.message,
    };
  }
};

const getAllUser = async (tokenJson) => {
  try {
    const snapshot = await database
      .collection("users")
      .where("organizationId", "==", tokenJson.organizationId)
      .where("role", "in", ["admin", "user"])
      .get();

    const orgSnapshot = await database
      .collection("organization")
      .doc(tokenJson.organizationId)
      .get();

    if (snapshot.empty) {
      return {
        status: true,
        message: "No users found",
        data: [],
      };
    }

    const orgData = orgSnapshot.exists ? orgSnapshot.data() : null;

    const users = snapshot.docs.map((doc) => ({
      id: doc.id,
      orgName: orgData?.name || "",
      ...doc.data(),
    }));

    return {
      status: true,
      message: "Users fetched successfully",
      data: users,
    };
  } catch (error) {
    console.error("DB Login Error:", error);

    return {
      status: false,
      message: "Error while fetching users",
      error: error.message,
    };
  }
};

const deleteUser = async (id) => {
  try {
    await database.collection("users").doc(id).delete();
    return;
  } catch (error) {
    console.error("DB Delete User Error:", error);
    return {
      status: false,
      message: "Error while deleting user",
      error: error.message,
    };
  }
};

//  organization

const createOrganization = async (name, email, status) => {
  try {
    const newOrganizationRef = await database.collection("organization").add({
      name: name,
      email: email,
      status: status,
      createDate: +new Date(),
    });

    return newOrganizationRef;
  } catch (error) {
    console.error("Create Organization Error:", error);
    return {
      status: false,
      message: "Error creating Organization",
      error: error.message,
    };
  }
};

const getAlLOrganization = async () => {
  try {
    const snapshot = await database.collection("organization").get();

    if (snapshot.empty) {
      return {
        status: true,
        message: "No organization found",
        data: [],
      };
    }
    const organization = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return {
      status: true,
      message: "organization fetched successfully",
      data: organization,
    };
  } catch (error) {
    console.error("DB Login Error:", error);
    return {
      status: false,
      message: "Error while fetching organization",
      error: error.message,
    };
  }
};

const deleteOrganization = async (id) => {
  try {
    await database.collection("organization").doc(id).delete();
    return;
  } catch (error) {
    console.error("DB Delete organization Error:", error);
    return {
      status: false,
      message: "Error while deleting organization",
      error: error.message,
    };
  }
};

// feature

const getAllFeature = async (access) => {
  try {
    const snapshot = await database.collection("features").get();

    if (snapshot.empty) {
      return {
        status: false,
        message: "No features found in database",
        data: {},
      };
    }

    const allFeatures = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    const accessibleFeatures = {};
    allFeatures.forEach((feature) => {
      const key = feature.type;

      if (access[key]?.read) {
        accessibleFeatures[key] = feature;
      }
    });

    if (Object.keys(accessibleFeatures).length === 0) {
      return {
        status: false,
        message: "You do not have access to any features",
        data: {},
      };
    }

    return {
      status: true,
      message: "Features fetched successfully",
      data: accessibleFeatures,
    };
  } catch (error) {
    console.error("DB Login Error:", error);

    return {
      status: false,
      message: "Error while fetching features",
      error: error.message,
      data: {},
    };
  }
};

const createFeature = async (data) => {
  try {
    const snapshot = await database.collection("features").add({
      ...data,
      createDate: new Date(),
    });
    return {
      status: true,
      message: "features Created successfully",
      data: {
        id: snapshot.id,
        ...data,
      },
    };
  } catch (error) {
    console.error("Create Feature Error:", error);
    return {
      status: false,
      message: "Error creating feature",
      error: error.message,
    };
  }
};

const updateFeature = async (id, data) => {
  try {
    await database
      .collection("features")
      .doc(id)
      .update({
        ...data,
        updateDate: new Date(),
      });
    return {
      status: true,
      message: "features Updated successfully",
      data: { id, ...data },
    };
  } catch (error) {
    console.error("Update Feature Error:", error);
    return {
      status: false,
      message: "Error updating feature",
      error: error.message,
    };
  }
};

const deleteFeature = async (id) => {
  try {
    await database.collection("features").doc(id).delete();
    return { status: true, message: "feature deleted successfully" };
  } catch (error) {
    console.error("Delete Feature Error:", error);
    return {
      status: false,
      message: "Error deleting feature",
      error: error.message,
    };
  }
};

const checkFeature = async (type, access) => {
  try {
    if (!access?.[type]?.read) {
      return {
        status: false,
        message: `No read access for ${type}`,
        data: [],
      };
    }

    const snapshot = await database
      .collection("features")
      .where("type", "==", type)
      .get();

    if (snapshot.empty) {
      return {
        status: true,
        message: "No data found",
        data: [],
      };
    }

    const features = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return {
      status: true,
      message: "Features fetched successfully",
      data: features,
    };
  } catch (error) {
    console.error("Check Feature Error:", error);
    return {
      status: false,
      message: "Error checking feature",
      error: error.message,
    };
  }
};

module.exports = {
  database,
  checkUserLogin,
  getAllUser,
  createUser,
  deleteUser,
  createOrganization,
  getAlLOrganization,
  deleteOrganization,
  createFeature,
  updateFeature,
  deleteFeature,
  getAllFeature,
  checkFeature,
};
