// task1
// The Node.js Event Loop is a core mechanism implemented by
//  the libuv C++ library that allows Node.js to perform non-blocking I/O
//  operations despite JavaScript running on a single thread
// task2 
// it serves as the core engine responsible for managing the Event Loop,
//  handling asynchronous I/O tasks, and maintaining an internal Thread Pool
// task3
// through a single-threaded architecture powered by V8 and libuv,
// which offloads blocking tasks to the operating system or a background thread pool
// task4
//  the Call Stack executes synchronous code, the Event Queue stores completed asynchronous callbacks,
//  and the Event Loop acts as a coordinator that moves callbacks from the queue to the stack
// task5
// a collection of background worker threads provided by the libuv library to handle heavy, blocking, 
// or synchronous operations without stopping the main JavaScript event loop
// task6
// Node.js handles blocking and non-blocking code execution by using a single-threaded Event Loop
// for JavaScript execution and offloading time-consuming operations to the system kernel or a background thread pool (via libuv).