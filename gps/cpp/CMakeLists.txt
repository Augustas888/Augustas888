cmake_minimum_required(VERSION 3.16)
project(eurotrack_cpp CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

if(NOT CMAKE_BUILD_TYPE)
  set(CMAKE_BUILD_TYPE Release)
endif()

# cpp-httplib is header-only and pulled in via FetchContent.
include(FetchContent)
FetchContent_Declare(
  httplib
  GIT_REPOSITORY https://github.com/yhirose/cpp-httplib.git
  GIT_TAG        v0.15.3
)
FetchContent_MakeAvailable(httplib)

# nlohmann/json for ergonomic JSON.
FetchContent_Declare(
  json
  GIT_REPOSITORY https://github.com/nlohmann/json.git
  GIT_TAG        v3.11.3
)
FetchContent_MakeAvailable(json)

add_executable(eurotrack src/main.cpp)
target_link_libraries(eurotrack PRIVATE httplib::httplib nlohmann_json::nlohmann_json)

if(UNIX)
  target_link_libraries(eurotrack PRIVATE pthread)
endif()

# Bake the web/ directory path in for runtime serving.
target_compile_definitions(eurotrack PRIVATE
  EUROTRACK_WEB_DIR="${CMAKE_CURRENT_SOURCE_DIR}/web")
