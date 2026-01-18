import { toast } from "react-hot-toast"
import { apiConnector } from "../apiConnector"
import { courseEndpoints } from "../apis"

const {
  COURSE_DETAILS_API,
  COURSE_CATEGORIES_API,
  GET_ALL_COURSE_API,
  CREATE_COURSE_API,
  EDIT_COURSE_API,
  CREATE_SECTION_API,
  CREATE_SUBSECTION_API,
  UPDATE_SECTION_API,
  UPDATE_SUBSECTION_API,
  DELETE_SECTION_API,
  DELETE_SUBSECTION_API,
  GET_ALL_INSTRUCTOR_COURSES_API,
  DELETE_COURSE_API,
  GET_FULL_COURSE_DETAILS_AUTHENTICATED,
  CREATE_RATING_API,
  LECTURE_COMPLETION_API,
} = courseEndpoints

// ================== HELPER ==================
const handleError = (error, defaultMessage) => {
  const message =
    error?.response?.data?.message ||
    error?.message ||
    defaultMessage
  toast.error(message)
  throw error
}

const withToast = async (fn) => {
  const toastId = toast.loading("Loading...")
  try {
    return await fn()
  } finally {
    toast.dismiss(toastId)
  }
}

// ================== COURSES ==================
export const getAllCourses = async () => {
  return withToast(async () => {
    try {
      const response = await apiConnector("GET", GET_ALL_COURSE_API)
      if (!response?.data?.success) {
        throw new Error("Could not fetch courses")
      }
      return response.data.data
    } catch (error) {
      handleError(error, "Failed to load courses")
      return []
    }
  })
}

export const fetchCourseDetails = async (courseId) => {
  return withToast(async () => {
    try {
      const response = await apiConnector("POST", COURSE_DETAILS_API, {
        courseId,
      })
      if (!response?.data?.success) {
        throw new Error(response.data.message)
      }
      return response.data
    } catch (error) {
      handleError(error, "Failed to fetch course details")
      return null
    }
  })
}

export const fetchCourseCategories = async () => {
  try {
    const response = await apiConnector("GET", COURSE_CATEGORIES_API)
    if (!response?.data?.success) {
      throw new Error("Could not fetch categories")
    }
    return response.data.data
  } catch (error) {
    handleError(error, "Failed to load categories")
    return []
  }
}

// ================== COURSE CRUD ==================
export const addCourseDetails = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        CREATE_COURSE_API,
        data,
        {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        }
      )
      if (!response?.data?.success) {
        throw new Error("Could not add course")
      }
      toast.success("Course created successfully")
      return response.data.data
    } catch (error) {
      handleError(error, "Failed to create course")
      return null
    }
  })
}

export const editCourseDetails = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        EDIT_COURSE_API,
        data,
        {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        }
      )
      if (!response?.data?.success) {
        throw new Error("Could not update course")
      }
      toast.success("Course updated successfully")
      return response.data.data
    } catch (error) {
      handleError(error, "Failed to update course")
      return null
    }
  })
}

// ================== SECTIONS ==================
export const createSection = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        CREATE_SECTION_API,
        data,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not create section")
      }
      toast.success("Section created")
      return response.data.updatedCourse
    } catch (error) {
      handleError(error, "Failed to create section")
      return null
    }
  })
}

export const updateSection = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        UPDATE_SECTION_API,
        data,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not update section")
      }
      toast.success("Section updated")
      return response.data.data
    } catch (error) {
      handleError(error, "Failed to update section")
      return null
    }
  })
}

export const deleteSection = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        DELETE_SECTION_API,
        data,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not delete section")
      }
      toast.success("Section deleted")
      return true
    } catch (error) {
      handleError(error, "Failed to delete section")
      return false
    }
  })
}

// ================== SUBSECTIONS ==================
export const createSubSection = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        CREATE_SUBSECTION_API,
        data,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not add lecture")
      }
      toast.success("Lecture added")
      return response.data.data
    } catch (error) {
      handleError(error, "Failed to add lecture")
      return null
    }
  })
}

export const updateSubSection = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        UPDATE_SUBSECTION_API,
        data,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not update lecture")
      }
      toast.success("Lecture updated")
      return response.data.data
    } catch (error) {
      handleError(error, "Failed to update lecture")
      return null
    }
  })
}

export const deleteSubSection = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        DELETE_SUBSECTION_API,
        data,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not delete lecture")
      }
      toast.success("Lecture deleted")
      return true
    } catch (error) {
      handleError(error, "Failed to delete lecture")
      return false
    }
  })
}

// ================== INSTRUCTOR ==================
export const fetchInstructorCourses = async (token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "GET",
        GET_ALL_INSTRUCTOR_COURSES_API,
        null,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not fetch instructor courses")
      }
      return response.data.data
    } catch (error) {
      handleError(error, "Failed to load instructor courses")
      return []
    }
  })
}

export const deleteCourse = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "DELETE",
        DELETE_COURSE_API,
        data,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not delete course")
      }
      toast.success("Course deleted")
      return true
    } catch (error) {
      handleError(error, "Failed to delete course")
      return false
    }
  })
}

// ================== COURSE DETAILS ==================
export const getFullDetailsOfCourse = async (courseId, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        GET_FULL_COURSE_DETAILS_AUTHENTICATED,
        { courseId },
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not fetch course details")
      }
      return response.data.data
    } catch (error) {
      handleError(error, "Failed to load course details")
      return null
    }
  })
}

// ================== LECTURE COMPLETION ==================
export const markLectureAsComplete = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        LECTURE_COMPLETION_API,
        data,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not mark lecture complete")
      }
      toast.success("Lecture completed")
      return true
    } catch (error) {
      handleError(error, "Failed to complete lecture")
      return false
    }
  })
}

// ================== RATINGS ==================
export const createRating = async (data, token) => {
  return withToast(async () => {
    try {
      const response = await apiConnector(
        "POST",
        CREATE_RATING_API,
        data,
        { Authorization: `Bearer ${token}` }
      )
      if (!response?.data?.success) {
        throw new Error("Could not create rating")
      }
      toast.success("Rating submitted")
      return true
    } catch (error) {
      handleError(error, "Failed to submit rating")
      return false
    }
  })
}
