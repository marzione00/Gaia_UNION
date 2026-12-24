/** A large class written in several modules: each module exports an object of methods on one subject, and the file of
 * the class puts them together. Getters are kept as getters. A name used twice is an error, since the second method
 * would silently replace the first. */
export function compose(Class, ...parts) {
    for (const part of parts)
        for (const [name, method] of Object.entries(Object.getOwnPropertyDescriptors(part))) {
            if (Object.hasOwn(Class.prototype, name)) throw new Error(`${Class.name}: «${name}» è definito due volte`);
            Object.defineProperty(Class.prototype, name, { ...method, enumerable: false });
        }
    return Class;
}
